import { useContext, useEffect, useState } from 'react';
import { case001 } from '../content/case001';
import type { Difficulty, Lang } from '../content/types';
import { newGame } from '../engine/state';
import { LangContext, useT } from '../i18n';
import { cleanCode, getBackend, newRoomCode } from '../sync';
import { Room } from './Room';
import { load, save } from './storage';

function readRoomParam(): string | null {
  const code = new URLSearchParams(location.search).get('room');
  return code ? cleanCode(code) : null;
}

export function App() {
  const [lang, setLangState] = useState<Lang>(() => (load('tou:lang') === 'en' ? 'en' : 'vi'));
  const [room, setRoom] = useState<string | null>(readRoomParam);

  const setLang = (l: Lang) => {
    setLangState(l);
    save('tou:lang', l);
  };
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const enter = (code: string | null) => {
    const url = new URL(location.href);
    if (code) url.searchParams.set('room', code);
    else url.searchParams.delete('room');
    history.pushState(null, '', url);
    if (code) save('tou:last', code);
    setRoom(code);
  };
  useEffect(() => {
    const onPop = () => setRoom(readRoomParam());
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {room ? <Room key={room} code={room} onLeave={() => enter(null)} /> : <Home onEnter={enter} />}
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

function Home({ onEnter }: { onEnter: (code: string) => void }) {
  const { t, l } = useT();
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [demo, setDemo] = useState(false);
  const last = load('tou:last');

  useEffect(() => {
    getBackend()
      .then((b) => setDemo(b.kind === 'local'))
      .catch(() => setError(t('connectError')));
  }, []);

  const create = async () => {
    setBusy(true);
    setError('');
    try {
      const backend = await getBackend();
      for (let i = 0; i < 5; i++) {
        const c = newRoomCode();
        if (await backend.createRoom(c, newGame(case001.id, difficulty, Date.now()))) return onEnter(c);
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
      if (await backend.roomExists(c)) onEnter(c);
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
        <span className="brand-mark" aria-hidden>◉</span>
        <LangToggle />
      </header>
      <main className="home-main">
        <p className="eyebrow">{t('appSub')}</p>
        <h1 className="display">{t('appName')}</h1>
        <p className="lead">{t('lead')}</p>

        <section className="case-card">
          <div className="case-stamp">001</div>
          <p className="eyebrow">{l(case001.subtitle)}</p>
          <h2>{l(case001.title)}</h2>
          <p className="muted">{l(case001.tagline)}</p>
          <p className="meta">{t('minutes')}</p>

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
            {busy ? t('connecting') : t('createRoom')}
          </button>
        </section>

        <section className="join-card">
          <label className="label" htmlFor="code">{t('roomCode')}</label>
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
              {t('resume')} · <span className="mono">{last}</span>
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
