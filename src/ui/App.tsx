import { useContext, useEffect, useState } from 'react';
import { CASES, getCase } from '../content';
import type { Difficulty, Lang } from '../content/types';
import { newGame, type Mode } from '../engine/state';
import { LangContext, useT } from '../i18n';
import { cleanCode, getBackend, newRoomCode } from '../sync';
import { localBackend } from '../sync/local';
import { CoverImage } from './Visual';
import { Room } from './Room';
import { load, save } from './storage';

interface RoomRef {
  code: string;
  solo: boolean;
}

function readRoomParam(): RoomRef | null {
  const p = new URLSearchParams(location.search);
  const code = p.get('room');
  return code ? { code: cleanCode(code), solo: p.has('solo') } : null;
}

function readLast(): RoomRef | null {
  const raw = load('tou:last');
  if (!raw) return null;
  try {
    const v = JSON.parse(raw);
    if (v && typeof v.code === 'string') return { code: cleanCode(v.code), solo: Boolean(v.solo) };
  } catch {
    /* older format: a bare code */
  }
  return { code: cleanCode(raw), solo: false };
}

export function App() {
  const [lang, setLangState] = useState<Lang>(() => (load('tou:lang') === 'en' ? 'en' : 'vi'));
  const [room, setRoom] = useState<RoomRef | null>(readRoomParam);

  const setLang = (l: Lang) => {
    setLangState(l);
    save('tou:lang', l);
  };
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const enter = (ref: RoomRef | null) => {
    const url = new URL(location.href);
    url.searchParams.delete('room');
    url.searchParams.delete('solo');
    if (ref) {
      url.searchParams.set('room', ref.code);
      if (ref.solo) url.searchParams.set('solo', '1');
      save('tou:last', JSON.stringify(ref));
    }
    history.pushState(null, '', url);
    setRoom(ref);
  };
  useEffect(() => {
    const onPop = () => setRoom(readRoomParam());
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {room ? <Room key={room.code} code={room.code} solo={room.solo} onLeave={() => enter(null)} /> : <Home onEnter={enter} />}
    </LangContext.Provider>
  );
}

export function LangToggle() {
  const { lang, setLang } = useContext(LangContext);
  const { t } = useT();
  return (
    <button className="btn ghost small" onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')} aria-label={t('languageName')} title={t('languageName')}>
      {t('language')}
    </button>
  );
}

function Home({ onEnter }: { onEnter: (ref: RoomRef) => void }) {
  const { t, l } = useT();
  const [caseId, setCaseId] = useState(() => (CASES.some((c) => c.id === load('tou:case')) ? load('tou:case')! : CASES[0].id));
  const [mode, setMode] = useState<Mode>('duo');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [demo, setDemo] = useState(false);
  const last = readLast();
  const chosen = getCase(caseId);

  useEffect(() => {
    getBackend()
      .then((b) => setDemo(b.kind === 'local'))
      .catch(() => setError(t('connectError')));
  }, []);

  const pick = (id: string) => {
    setCaseId(id);
    save('tou:case', id);
  };

  const create = async () => {
    setBusy(true);
    setError('');
    try {
      // Solo games never need the server: they live on this device.
      const backend = mode === 'solo' ? localBackend : await getBackend();
      for (let i = 0; i < 5; i++) {
        const c = newRoomCode();
        if (await backend.createRoom(c, newGame(chosen.id, difficulty, Date.now(), mode))) return onEnter({ code: c, solo: mode === 'solo' });
      }
      setError(t('connectError'));
    } catch {
      setError(t('connectError'));
    } finally {
      setBusy(false);
    }
  };

  const join = async (raw: string) => {
    const c = cleanCode(raw);
    if (c.length !== 6) return;
    setBusy(true);
    setError('');
    try {
      const backend = await getBackend();
      if (await backend.roomExists(c)) onEnter({ code: c, solo: false });
      else setError(t('roomNotFound'));
    } catch {
      setError(t('connectError'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="home">
      <header className="home-top">
        <span className="wordmark">{t('appName')}</span>
        <LangToggle />
      </header>
      <main className="home-main">
        <h1 className="library-title">{t('libraryTitle')}</h1>
        <div className="library" role="radiogroup" aria-label={t('libraryTitle')}>
          {CASES.map((c, i) => (
            <button key={c.id} role="radio" aria-checked={c.id === caseId} className={`case-tile ${c.id === caseId ? 'on' : ''}`} onClick={() => pick(c.id)}>
              <span className="case-tile-cover">
                <CoverImage c={c} alt={l(c.title)} />
                <span className="case-stamp">{String(i + 1).padStart(3, '0')}</span>
              </span>
              <span className="case-tile-body">
                <strong>{l(c.title)}</strong>
                <span className="small muted">{l(c.duration)}</span>
              </span>
            </button>
          ))}
        </div>

        <section className="case-card">
          <div className="case-info">
            <p className="kicker">{l(chosen.subtitle)}</p>
            <h2 className="display">{l(chosen.title)}</h2>
            <p className="tagline">{l(chosen.tagline)}</p>

            <div className="mode-pick" role="radiogroup" aria-label={t('howToPlay')}>
              {(['duo', 'solo'] as Mode[]).map((m) => (
                <button key={m} role="radio" aria-checked={mode === m} className={`mode ${mode === m ? 'on' : ''}`} onClick={() => setMode(m)}>
                  <strong>{t(m === 'duo' ? 'modeDuo' : 'modeSolo')}</strong>
                  <span className="small muted">{t(m === 'duo' ? 'modeDuoHint' : 'modeSoloHint')}</span>
                </button>
              ))}
            </div>

            <div className="field">
              <span className="label">{t('difficulty')}</span>
              <div className="segmented" role="radiogroup" aria-label={t('difficulty')}>
                {(['medium', 'hard'] as Difficulty[]).map((d) => (
                  <button key={d} role="radio" aria-checked={difficulty === d} className={difficulty === d ? 'on' : ''} onClick={() => setDifficulty(d)}>
                    {t(d)}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn primary block" disabled={busy} onClick={create}>
              {busy ? t('connecting') : t(mode === 'solo' ? 'startSolo' : 'createRoom')}
            </button>
          </div>
        </section>

        <section className="join-card">
          <label className="label" htmlFor="code">{t('joinTitle')}</label>
          <form
            className="join-row"
            onSubmit={(e) => {
              e.preventDefault();
              join(code);
            }}
          >
            <input
              id="code"
              className="code-input"
              value={code}
              placeholder={t('codePlaceholder')}
              autoComplete="off"
              autoCapitalize="characters"
              onChange={(e) => setCode(cleanCode(e.target.value))}
            />
            <button className="btn" disabled={busy || code.length !== 6}>{t('joinRoom')}</button>
          </form>
          {last && (
            <button className="btn ghost block" onClick={() => onEnter(last)}>
              {t(last.solo ? 'resumeSolo' : 'resume')} <span className="num">{last.code}</span>
            </button>
          )}
        </section>

        {error && <p className="error" role="alert">{error}</p>}
        {demo && <p className="note">{t('demoMode')}</p>}
      </main>
      <footer className="home-foot">{t('footer')}</footer>
    </div>
  );
}
