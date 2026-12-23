import type { ReactNode } from 'react';

// Ink line-art set. One stroke weight, one ink, one red accent: the red marks
// the detail a detective should notice. Drawn on a 160x120 grid; colours come
// from CSS variables so cards can sit on paper or on the dark board.

const INK = 'var(--art-ink)';
const RED = 'var(--art-red)';
const line = { fill: 'none', stroke: INK, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const red = { ...line, stroke: RED } as const;
const thin = { ...line, strokeWidth: 1.4 } as const;

const ART: Record<string, ReactNode> = {
  // ---------- objects ----------
  folder: (
    <>
      <path {...line} d="M26 36h38l8 9h62v55H26z" />
      <path {...thin} d="M40 62h60M40 72h72M40 82h48" />
      <rect {...red} x="96" y="50" width="30" height="16" rx="2" transform="rotate(-10 111 58)" />
    </>
  ),
  clipboard: (
    <>
      <rect {...line} x="50" y="20" width="60" height="86" rx="4" />
      <rect {...line} x="66" y="14" width="28" height="12" rx="3" />
      <path {...thin} d="M70 46h28M70 62h28M70 78h28M70 94h20" />
      <path {...thin} d="M58 45l3 3 5-6M58 61l3 3 5-6M58 77l3 3 5-6" />
      <circle {...red} cx="62" cy="94" r="5" />
    </>
  ),
  camera: (
    <>
      <path {...line} d="M30 30h24v8" />
      <path {...line} d="M42 38l70 20-6 18-70-20z" />
      <path {...line} d="M112 58l14 2-4 16-14-2" />
      <circle cx="58" cy="52" r="3.5" fill={RED} />
      <path {...thin} d="M128 64q12 4 14 18M126 72q6 2 7 9" />
    </>
  ),
  lift: (
    <>
      <rect {...line} x="46" y="22" width="68" height="86" />
      <path {...line} d="M80 22v86" />
      <path {...red} d="M72 14l8-6 8 6M72 6" />
      <path {...thin} d="M54 60h4M102 60h4" />
      <path {...red} d="M126 50l6 8 6-8M126 76l6-8 6 8" />
    </>
  ),
  calendar: (
    <>
      <rect {...line} x="32" y="26" width="96" height="78" rx="4" />
      <path {...line} d="M32 44h96M54 18v14M106 18v14" />
      <path {...thin} d="M56 44v60M80 44v60M104 44v60M32 64h96M32 84h96" />
      <circle {...red} cx="92" cy="74" r="10" />
    </>
  ),
  ledger: (
    <>
      <path {...line} d="M80 32q-22-10-50-6v74q28-4 50 6q22-10 50-6V26q-28-4-50 6zM80 32v74" />
      <path {...thin} d="M40 44h30M40 54h30M40 64h24M90 44h30M90 54h30M90 64h30M90 74h24" />
      <path {...red} d="M88 82h30" />
      <path {...red} d="M38 76q8-6 16 0t16 0" />
    </>
  ),
  diary: (
    <>
      <rect {...line} x="44" y="22" width="62" height="84" rx="3" />
      <path {...line} d="M54 22v84" />
      <path {...red} d="M96 22v84" strokeWidth={4} />
      <path {...line} d="M116 30l10 4-24 66-8 4 0-9z" />
    </>
  ),
  needle: (
    <>
      <path {...line} d="M34 96L118 24" />
      <ellipse {...line} cx="114" cy="28" rx="3" ry="6" transform="rotate(40 114 28)" />
      <path {...red} d="M114 28q20 10 6 30t-30 22q-24 4-30 22" />
    </>
  ),
  stain: (
    <>
      <path d="M58 54q8-18 28-12q22-4 26 14q14 8 4 22q-4 16-24 14q-14 10-28-2q-18-4-14-18q-6-12 8-18z" fill={RED} fillOpacity={0.72} />
      <path {...thin} d="M112 72q16 2 28 8M110 80q14 6 22 14M108 88q10 8 14 16" />
      <path {...line} d="M20 104h120" />
    </>
  ),
  watch: (
    <>
      <circle {...line} cx="80" cy="64" r="34" />
      <path {...line} d="M80 30v-8M74 22h12" />
      <path {...line} d="M80 64l-18 6M80 64l10-30" />
      <path {...red} d="M96 40l-8 14 10 4-6 14M60 86l10-10" />
    </>
  ),
  desk: (
    <>
      <path {...line} d="M16 70h128M28 70v38M132 70v38" />
      <rect {...line} x="96" y="42" width="34" height="28" />
      <path {...thin} d="M102 50h22M102 58h22" />
      <ellipse {...red} cx="58" cy="64" rx="18" ry="5" strokeDasharray="4 5" />
    </>
  ),
  window: (
    <>
      <rect {...line} x="44" y="18" width="72" height="88" />
      <path {...line} d="M80 18v88M44 62h72" />
      <path {...line} d="M116 18q14 30 2 60q-6 20 6 32" />
      <path {...thin} d="M56 30l-4 8M72 34l-4 8M92 28l-4 8M104 40l-4 8M60 76l-4 8M98 74l-4 8" />
      <path {...red} d="M38 106h84" strokeDasharray="2 6" />
    </>
  ),
  recorder: (
    <>
      <rect {...line} x="56" y="16" width="48" height="90" rx="8" />
      <rect {...line} x="64" y="26" width="32" height="18" rx="2" />
      <path {...thin} d="M66 58h28M66 66h28M66 74h28" />
      <circle cx="80" cy="92" r="6" fill={RED} />
    </>
  ),
  wheels: (
    <>
      <path {...line} d="M24 104q40-20 60-50t52-34" strokeDasharray="8 7" />
      <path {...line} d="M44 108q40-20 60-50t40-30" strokeDasharray="8 7" />
      <path {...red} d="M128 14l14 8-12 10" />
    </>
  ),
  speech: (
    <>
      <path {...line} d="M30 28h100a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8H72l-22 18v-18H30a8 8 0 0 1-8-8V36a8 8 0 0 1 8-8z" />
      <circle cx="58" cy="56" r="3.5" fill={INK} />
      <circle cx="80" cy="56" r="3.5" fill={INK} />
      <circle cx="102" cy="56" r="3.5" fill={RED} />
    </>
  ),
  monitor: (
    <>
      <rect {...line} x="26" y="18" width="108" height="70" rx="4" />
      <path {...thin} d="M34 36h92M34 50h92M34 64h92M34 78h92" />
      <path {...line} d="M80 88v14M58 106h44" />
      <circle cx="120" cy="28" r="4" fill={RED} />
    </>
  ),
  mop: (
    <>
      <path {...line} d="M40 64h48l-6 42H46z" />
      <path {...line} d="M120 14L84 84" />
      <path {...line} d="M84 84l-12 22M84 84l-4 24M84 84l6 22M84 84l14 18" />
      <path {...red} d="M20 110q30-6 60 0t60 0" />
    </>
  ),
  car: (
    <>
      <path {...line} d="M22 86h96v-16l-14-4-14-16H58L44 66l-22 4z" />
      <circle {...line} cx="46" cy="88" r="9" />
      <circle {...line} cx="96" cy="88" r="9" />
      <path {...line} d="M130 104V40" />
      <path {...red} d="M130 44l-8-24" strokeWidth={5} strokeDasharray="6 6" />
    </>
  ),
  keycard: (
    <>
      <rect {...line} x="30" y="34" width="84" height="56" rx="7" />
      <rect {...line} x="42" y="48" width="18" height="14" rx="2" />
      <path {...red} d="M30 78h84" strokeWidth={5} />
      <path {...line} d="M122 46q10 16 0 32M132 40q16 22 0 44" />
    </>
  ),
  phone: (
    <>
      <rect {...line} x="56" y="18" width="48" height="88" rx="8" />
      <path {...thin} d="M72 26h16M72 96h16" />
      <path {...red} d="M112 40q10 10 0 20M120 34q16 16 0 32" />
      <path {...thin} d="M66 48h28M66 58h20" />
    </>
  ),
  cart: (
    <>
      <path {...line} d="M28 44h104l-10 48H38z" />
      <path {...line} d="M36 44q20-18 44-8q24-16 48 8" />
      <circle {...line} cx="46" cy="102" r="6" />
      <circle {...line} cx="114" cy="102" r="6" />
      <path {...red} d="M132 44l8-14" />
    </>
  ),
  still: (
    <>
      <path {...line} d="M18 30V18h14M128 18h14v12M142 92v12h-14M32 104H18V92" />
      <path {...line} d="M46 52h56l-6 30H52z" />
      <circle {...thin} cx="56" cy="88" r="4" />
      <circle {...thin} cx="92" cy="88" r="4" />
      <path {...line} d="M102 56q20-4 36 4" />
      <path {...red} d="M128 54l4 12" strokeWidth={4} />
      <text x="24" y="98" fontSize="9" fill={INK} fontFamily="monospace">21:31</text>
    </>
  ),
  invoice: (
    <>
      <path {...thin} d="M48 14h56v78" />
      <path {...thin} d="M42 20h56v78" />
      <path {...line} d="M36 26h56v80l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5z" />
      <path {...thin} d="M46 42h36M46 52h36M46 62h24" />
      <path {...red} d="M48 84q6-10 12 0t12-2q6-6 10 2" />
    </>
  ),
  bank: (
    <>
      <path {...line} d="M30 46l50-26 50 26zM34 96h92M30 104h100" />
      <path {...line} d="M46 52v40M68 52v40M92 52v40M114 52v40" />
      <path {...red} d="M138 70h-30m8-8-8 8 8 8" />
    </>
  ),
  seal: (
    <>
      <rect {...line} x="46" y="16" width="68" height="94" />
      <circle {...line} cx="104" cy="66" r="3" />
      <path {...red} d="M40 30l80 66M120 30L40 96" strokeWidth={5} />
    </>
  ),
  hanger: (
    <>
      <path {...line} d="M80 30a8 8 0 1 0-8-8M80 30v6L30 64h100L80 36" />
      <path {...thin} d="M44 64v44M116 64v44M44 108h72" />
      <path {...red} d="M40 98h12M108 98h12" strokeWidth={4} />
    </>
  ),
  briefcase: (
    <>
      <rect {...line} x="26" y="40" width="108" height="66" rx="5" />
      <path {...line} d="M64 40V30h32v10M26 66h108" />
      <rect {...red} x="72" y="60" width="16" height="12" rx="2" />
    </>
  ),
  letter: (
    <>
      <rect {...line} x="26" y="32" width="108" height="70" rx="3" />
      <path {...line} d="M26 32l54 40 54-40M26 102l40-34M134 102l-40-34" />
      <circle cx="80" cy="72" r="9" fill={RED} />
    </>
  ),
  sheet: (
    <>
      <path {...line} d="M14 100h132" />
      <path {...line} d="M24 100q6-26 30-28q16-14 34-6q26-4 36 14q10 8 12 20" />
      <path {...thin} d="M56 86q10-6 24-2M92 84q12-2 22 6" />
      <path {...red} d="M30 106l100 0" strokeDasharray="3 7" />
    </>
  ),
  tube: (
    <>
      <path {...line} d="M10 30h140" />
      <rect {...line} x="26" y="42" width="108" height="14" rx="7" />
      <rect {...line} x="26" y="72" width="108" height="14" rx="7" />
      <path {...red} d="M84 72l-4 7 5 3-3 4" />
      <path {...thin} d="M40 100l2 0M60 108l2 0M100 104l2 0M120 110l2 0" />
    </>
  ),
  paperweight: (
    <>
      <path {...line} d="M48 96h64l-6-14H54z" />
      <path {...line} d="M60 82q0-18 20-24q-6-14 4-22q4 10 16 12q-8 4-6 12q10 6 8 22" />
      <path {...thin} d="M30 104q20-14 40-6q20-16 40-4q12-6 24 4" />
      <path {...red} d="M100 64l6-4M102 70l6 0" />
    </>
  ),
  thread: (
    <>
      <rect {...line} x="30" y="40" width="44" height="40" rx="3" />
      <rect {...line} x="86" y="40" width="44" height="40" rx="3" />
      <path {...line} d="M74 50h12M74 70h12" />
      <circle {...line} cx="80" cy="60" r="5" />
      <path {...red} d="M80 60q14 16 4 30t10 20q10 4 20-2" />
    </>
  ),
  blazer: (
    <>
      <path {...line} d="M60 18l20 22 20-22 26 12 10 70h-18l-4-34v52H46V58l-4 34H24l10-62z" />
      <path {...line} d="M80 40v66M60 18l8 30M100 18l-8 30" />
      <path {...red} d="M26 88h16" strokeWidth={4} />
      <path {...red} d="M30 92q-4 8 2 16" strokeWidth={1.6} />
    </>
  ),

  stamp: (
    <>
      <path {...line} d="M68 20h24v26l10 10v12H58V56l10-10z" />
      <path {...line} d="M50 76h60v10H50z" />
      <rect {...red} x="40" y="94" width="80" height="16" rx="2" />
    </>
  ),


  // ---------- case 002 objects ----------
  guestbook: (
    <>
      <rect {...line} x="34" y="22" width="92" height="80" rx="3" />
      <path {...line} d="M80 22v80" />
      <path {...thin} d="M42 38h30M42 48h30M42 58h30M42 68h30M88 38h30M88 48h30M88 58h22" />
      <path {...red} d="M88 70h30" />
      <path {...line} d="M128 30l10-6 4 6-10 6zM132 36l-26 50" />
    </>
  ),
  wrench: (
    <>
      <path {...line} d="M40 96l46-46a18 18 0 1 1 18 18l-46 46a8 8 0 0 1-18-18z" />
      <path {...line} d="M104 34l-8 8 6 10 10 6 8-8" />
      <rect {...red} x="112" y="82" width="24" height="18" rx="3" />
    </>
  ),
  catalogue: (
    <>
      <path {...line} d="M30 24h70l30 0v84H30z" />
      <path {...line} d="M30 24v84" />
      <path {...thin} d="M44 40h70M44 50h70M44 60h40" />
      <path {...line} d="M46 82h56M46 90h56M46 98h56" />
      <circle cx="60" cy="86" r="3" fill={INK} />
      <circle cx="74" cy="82" r="3" fill={INK} />
      <circle {...red} cx="86" cy="90" r="4" strokeDasharray="2 2" />
      <circle cx="100" cy="94" r="3" fill={INK} />
    </>
  ),
  glasscase: (
    <>
      <rect {...line} x="38" y="28" width="84" height="56" />
      <path {...line} d="M30 84h100v22H30z" />
      <path {...thin} d="M46 36l20 20M100 36l14 14" />
      <rect {...red} x="62" y="66" width="36" height="14" strokeDasharray="4 4" />
      <circle {...line} cx="80" cy="95" r="4" />
    </>
  ),
  keyhook: (
    <>
      <path {...line} d="M30 22h100" />
      <path {...line} d="M80 22v14q0 8-6 8" />
      <circle {...line} cx="80" cy="58" r="12" />
      <path {...line} d="M80 70v30M80 88h10M80 96h6" />
      <path {...red} d="M74 46q-10 10-6 30M86 46q10 10 6 30" />
    </>
  ),
  cameraphoto: (
    <>
      <rect {...line} x="28" y="38" width="104" height="64" rx="6" />
      <path {...line} d="M56 38l8-12h32l8 12" />
      <circle {...line} cx="80" cy="70" r="20" />
      <circle {...thin} cx="80" cy="70" r="11" />
      <circle cx="118" cy="50" r="4" fill={RED} />
    </>
  ),
  video: (
    <>
      <rect {...line} x="22" y="30" width="116" height="66" rx="6" />
      <path d="M70 48l26 15-26 15z" fill={RED} />
      <path {...thin} d="M30 104h100" />
      <circle {...line} cx="58" cy="104" r="3" />
    </>
  ),
  tickets: (
    <>
      <path {...line} d="M30 40h80v12a6 6 0 0 0 0 12v12H30V64a6 6 0 0 0 0-12z" transform="rotate(-8 70 58)" />
      <path {...line} d="M46 54h88v12a6 6 0 0 0 0 12v12H46V78a6 6 0 0 0 0-12z" />
      <path {...red} d="M110 54v36" strokeDasharray="3 4" />
      <path {...thin} d="M58 68h40M58 78h28" />
    </>
  ),
  backpack: (
    <>
      <path {...line} d="M48 40q0-20 32-20t32 20v62a6 6 0 0 1-6 6H54a6 6 0 0 1-6-6z" />
      <path {...line} d="M60 62h40v30H60z" />
      <path {...line} d="M66 20q0-8 14-8t14 8" />
      <path {...red} d="M68 50h28" strokeWidth={3} />
    </>
  ),
  key: (
    <>
      <circle {...line} cx="50" cy="60" r="18" />
      <circle {...thin} cx="50" cy="60" r="7" />
      <path {...line} d="M68 60h66M118 60v14M128 60v10" />
      <path {...red} d="M96 48l-8 24" strokeDasharray="3 3" />
    </>
  ),
  mold: (
    <>
      <rect {...line} x="30" y="34" width="100" height="62" rx="10" />
      <rect {...thin} x="44" y="46" width="72" height="38" rx="4" />
      <path {...red} d="M60 66q20-18 40 0q-20 18-40 0z" />
      <circle {...line} cx="80" cy="66" r="3" />
    </>
  ),
  boat: (
    <>
      <path {...line} d="M18 76h124l-18 22H36z" />
      <path {...line} d="M80 76V40M80 40l26 20H80" />
      <path {...thin} d="M10 106q20-6 40 0t40 0t40 0" />
      <circle {...red} cx="38" cy="60" r="8" />
      <path {...red} d="M38 52v-6M38 68v6" />
    </>
  ),
  musicbox: (
    <>
      <path {...line} d="M30 66h100v36H30z" />
      <path {...line} d="M30 66l14-30h100l-14 30" />
      <path {...thin} d="M44 36l100 0M58 52h60" />
      <path {...line} d="M46 82h68" />
      <path {...thin} d="M50 82v10M56 82v10M62 82v10M68 82v10M74 82v10M80 82v10M86 82v10M92 82v10M98 82v10M104 82v10M110 82v10" />
      <path {...red} d="M140 50q8-6 6-14M150 62q10-8 8-20" />
    </>
  ),
  bag: (
    <>
      <rect {...line} x="30" y="44" width="100" height="58" rx="8" />
      <path {...line} d="M30 44q50-36 100 0M56 44v-6h48v6" />
      <rect {...line} x="62" y="60" width="36" height="24" rx="4" />
      <path {...red} d="M40 98q10-8 20 0t20 0" />
    </>
  ),
  parcel: (
    <>
      <path {...line} d="M30 46l50-20 50 20v50l-50 20-50-20z" />
      <path {...line} d="M30 46l50 20 50-20M80 66v50" />
      <rect {...red} x="92" y="70" width="26" height="16" rx="2" transform="rotate(-20 105 78)" />
      <path {...thin} d="M54 36l50 20" />
    </>
  ),

  // ---------- case 002 places ----------
  gallery: (
    <>
      <path {...line} d="M10 106h140" />
      <rect {...line} x="56" y="40" width="48" height="34" />
      <path {...line} d="M48 74h64v32H48z" />
      <rect {...line} x="14" y="20" width="30" height="44" />
      <path {...line} d="M29 20v44M14 42h30" />
      <circle {...red} cx="130" cy="34" r="10" />
      <path {...red} d="M130 24v-8M130 44v4" />
    </>
  ),
  frontdesk: (
    <>
      <path {...line} d="M10 106h140M20 70h80v36M20 70v36" />
      <path {...line} d="M110 106l30-60M120 106l30-60" />
      <path {...thin} d="M114 94h26M120 82h26M126 70h26M132 58h22" />
      <path {...line} d="M40 30v12M34 42h12" />
      <circle {...line} cx="40" cy="50" r="6" />
      <path {...red} d="M70 40l6 8h-12z" />
    </>
  ),
  courtyard: (
    <>
      <path {...line} d="M10 30q70 20 140 0" />
      <ellipse {...red} cx="36" cy="46" rx="9" ry="12" />
      <ellipse {...line} cx="70" cy="52" rx="9" ry="12" />
      <ellipse {...red} cx="104" cy="52" rx="9" ry="12" />
      <ellipse {...line} cx="136" cy="44" rx="9" ry="12" />
      <path {...thin} d="M36 34v-6M70 40v-6M104 40v-6M136 32v-6" />
      <path {...line} d="M10 106h140" />
      <path {...thin} d="M30 106l10-22h80l10 22" />
    </>
  ),
  backroom: (
    <>
      <path {...line} d="M10 106h140" />
      <path {...line} d="M24 20h112" />
      <path {...line} d="M44 20v8M44 28l-10 16h20zM44 44l-8 40h16z" />
      <path {...red} d="M96 72q0-14 16-14t16 14v30H96z" />
      <path {...line} d="M88 102h48" />
    </>
  ),
  workshop: (
    <>
      <path {...line} d="M10 76h140M24 76v30M136 76v30" />
      <path {...line} d="M20 20h120M30 20v40M50 20v30M70 20v36M100 20v28M120 20v40" />
      <path {...line} d="M56 76V64h48v12" />
      <path {...red} d="M66 64l-6-10h40l-6 10" />
      <circle {...line} cx="128" cy="64" r="6" />
    </>
  ),
  river: (
    <>
      <path {...line} d="M10 60q70-40 140 0" />
      <path {...line} d="M30 60v14M60 46v28M100 46v28M130 60v14" />
      <path {...thin} d="M10 88q20-6 40 0t40 0t40 0t30 0M10 100q20-6 40 0t40 0t40 0t30 0" />
      <circle cx="44" cy="86" r="4" fill={RED} />
      <circle cx="116" cy="98" r="4" fill={RED} />
      <rect {...red} x="76" y="76" width="12" height="8" transform="rotate(20 82 80)" />
    </>
  ),
  lanternhouse: (
    <>
      <path {...line} d="M20 60l60-36 60 36" />
      <path {...line} d="M14 64h132M30 64v42M130 64v42M14 106h132" />
      <path {...line} d="M66 106V80h28v26" />
      <ellipse {...red} cx="44" cy="80" rx="8" ry="11" />
      <ellipse {...red} cx="116" cy="80" rx="8" ry="11" />
      <circle {...line} cx="28" cy="22" r="10" />
      <path {...thin} d="M44 69v-5M116 69v-5" />
    </>
  ),

  // ---------- places ----------
  archive: (
    <>
      <path {...line} d="M10 104h140" />
      <path {...line} d="M16 20h50v84M16 20v84M16 46h50M16 72h50" />
      <path {...thin} d="M22 30v14M28 26v18M34 30v14M44 28v16M22 56v14M30 54v16M40 58v12M50 54v16M22 82v20M34 84v18M46 80v22" />
      <path {...line} d="M84 72h52M90 72v32M130 72v32" />
      <rect {...line} x="96" y="20" width="40" height="36" />
      <path {...line} d="M116 20v36M96 38h40" />
      <ellipse {...red} cx="104" cy="96" rx="10" ry="3" />
    </>
  ),
  corridor: (
    <>
      <path {...line} d="M10 10l50 36h40l50-36M10 110l50-34h40l50 34" />
      <rect {...line} x="60" y="46" width="40" height="30" />
      <path {...line} d="M80 46v30" />
      <path {...line} d="M24 30v62l18-10V40z" />
      <path {...red} d="M50 100q14-12 22-24M70 104q8-14 14-28" strokeDasharray="5 5" />
    </>
  ),
  lobby: (
    <>
      <path {...line} d="M10 104h140" />
      <path {...line} d="M34 70h92v34M34 70v34" />
      <path {...line} d="M70 62a10 10 0 0 1 20 0zM80 52v-2" />
      <path {...line} d="M112 70V40l-10-8h20l-10 8" />
      <path {...line} d="M10 18l22 8-4 10-20-7" />
      <circle cx="16" cy="26" r="2.5" fill={RED} />
    </>
  ),
  security: (
    <>
      <rect {...line} x="20" y="16" width="56" height="38" rx="3" />
      <rect {...line} x="84" y="16" width="56" height="38" rx="3" />
      <rect {...line} x="52" y="60" width="56" height="34" rx="3" />
      <path {...thin} d="M28 30h40M92 30h40M60 74h40" />
      <path {...line} d="M10 106h140" />
      <circle cx="132" cy="24" r="3.5" fill={RED} />
    </>
  ),
  office: (
    <>
      <path {...line} d="M10 106h140M20 72h84M28 72v34M96 72v34" />
      <path {...line} d="M38 72V54l10-4M48 50l12 6" />
      <rect {...line} x="64" y="16" width="44" height="32" />
      <path {...thin} d="M70 24h14M70 32h20M90 22h12" />
      <path {...line} d="M128 22v6M118 34h20M128 28l-10 6M128 28l10 6" />
      <path {...red} d="M120 34l-4 46h24l-4-46" />
    </>
  ),
  floor2: (
    <>
      <path {...line} d="M10 106h140" />
      <rect {...line} x="56" y="20" width="48" height="86" />
      <circle {...line} cx="96" cy="66" r="3" />
      <rect {...red} x="68" y="30" width="24" height="12" rx="2" />
      <text x="72" y="40" fontSize="9" fill={RED} fontFamily="Georgia, serif">204</text>
      <path {...thin} d="M20 30v76M140 30v76" />
    </>
  ),
  b1: (
    <>
      <path {...line} d="M10 22h140M10 32h140" />
      <path {...line} d="M110 32v14" />
      <path {...line} d="M104 46h12l-6 10z" />
      <path {...red} d="M110 58v4M100 60l-3 3M120 60l3 3" />
      <path {...line} d="M14 106h20v-12h20v-12h20v-12h20" />
      <rect {...line} x="104" y="68" width="34" height="38" />
      <path {...red} d="M100 72l42 30M142 72l-42 30" strokeWidth={3} />
    </>
  ),

  // ---------- cover ----------
  hotel: (
    <>
      <path {...line} d="M0 110q40-24 80-22t80 22" />
      <path {...line} d="M44 92V44l36-20 36 20v48" />
      <path {...line} d="M80 24v-10" />
      <rect {...thin} x="56" y="52" width="10" height="12" />
      <rect {...thin} x="94" y="52" width="10" height="12" />
      <rect {...thin} x="56" y="72" width="10" height="12" />
      <rect x="94" y="72" width="10" height="12" fill={RED} />
      <path {...thin} d="M20 10l-6 14M40 4l-6 14M128 8l-6 14M150 16l-6 14M10 40l-6 14M144 46l-6 14" />
    </>
  ),
};

const PORTRAIT: Record<string, ReactNode> = {
  tai: (
    <>
      <circle {...line} cx="60" cy="44" r="18" />
      <path {...line} d="M44 34q6-12 16-12t16 12" />
      <path {...thin} d="M48 46h8M64 46h8M56 46h8M52 56q8 4 16 0" />
      <path {...line} d="M24 116q2-36 36-40q34 4 36 40" />
      <path {...red} d="M78 84h14v18H78z" />
    </>
  ),
  bao: (
    <>
      <circle {...line} cx="60" cy="44" r="18" />
      <path {...line} d="M42 42q-2-22 18-22q20 0 18 22l-4-10q-14 4-28 0z" />
      <path {...line} d="M24 116q2-36 36-40q34 4 36 40" />
      <path {...red} d="M40 90l40 22" strokeWidth={3} />
    </>
  ),
  thaovy: (
    <>
      <circle {...line} cx="60" cy="44" r="18" />
      <path {...line} d="M42 44q-4-26 18-26t18 26M78 40q6 10 4 22" />
      <path {...line} d="M24 116q2-36 36-40q34 4 36 40" />
      <ellipse {...red} cx="86" cy="96" rx="6" ry="8" />
      <path {...thin} d="M86 88v-6" />
    </>
  ),
  yen: (
    <>
      <circle {...line} cx="60" cy="44" r="18" />
      <path {...line} d="M40 46q-2-28 20-28t20 28q-6-4-10-14q-10 8-30 14z" />
      <path {...line} d="M24 116q2-36 36-40q34 4 36 40" />
      <rect {...red} x="48" y="92" width="24" height="16" rx="3" />
      <circle {...thin} cx="60" cy="100" r="4" />
    </>
  ),

  mai: (
    <>
      <circle {...line} cx="60" cy="44" r="18" />
      <path {...line} d="M42 42q0-24 18-24t18 24q-4-12-18-14q-14 2-18 14zM60 18a7 7 0 1 1 0-1" />
      <path {...line} d="M24 116q2-36 36-40q34 4 36 40M48 78l12 22 12-22" />
      <path {...red} d="M30 106h12" strokeWidth={4} />
    </>
  ),
  duy: (
    <>
      <circle {...line} cx="60" cy="44" r="18" />
      <path {...line} d="M42 40q2-18 18-18q16 0 18 14q-10-8-26-4" />
      <path {...thin} d="M48 46h8M64 46h8M56 46h8" />
      <path {...line} d="M24 116q2-36 36-40q34 4 36 40" />
      <path {...red} d="M60 80l-5 8 5 24 5-24z" />
    </>
  ),
  khai: (
    <>
      <circle {...line} cx="60" cy="46" r="18" />
      <path {...line} d="M40 38q4-16 20-16t20 16zM80 38h12" />
      <path {...line} d="M24 116q2-34 36-38q34 4 36 38M46 82v34M74 82v34" />
      <path {...red} d="M84 98l10-10 4 4-10 10" />
    </>
  ),
  ha: (
    <>
      <circle {...line} cx="60" cy="44" r="18" />
      <path {...line} d="M40 44q-2-26 20-26t20 26q2 18 6 30M40 44q-2 18-6 30" />
      <path {...line} d="M24 116q2-36 36-40q34 4 36 40" />
      <path {...red} d="M44 80q16 10 32 0l-4 14" />
    </>
  ),
};

export function Art({ id, className, label }: { id?: string; className?: string; label?: string }) {
  const body = (id && ART[id]) || ART.folder;
  return (
    <svg className={`art ${className ?? ''}`} viewBox="0 0 160 120" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {body}
    </svg>
  );
}

export function Portrait({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={`art portrait ${className ?? ''}`} viewBox="0 0 120 120" aria-hidden>
      {PORTRAIT[id]}
    </svg>
  );
}

/** Real-photo look (AI-generated, fictional places and people) with a shared old-film treatment. */
export function Photo({ id, alt, className }: { id: string; alt?: string; className?: string }) {
  return (
    <span className={`photo ${className ?? ''}`}>
      <img src={`${import.meta.env.BASE_URL}img/${id}.webp`} alt={alt ?? ''} loading="lazy" decoding="async" />
    </span>
  );
}

export const hasArt = (id: string) => id in ART;
export const hasPortrait = (id: string) => id in PORTRAIT;
