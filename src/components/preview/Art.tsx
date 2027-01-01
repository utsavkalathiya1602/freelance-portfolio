import type { Palette } from "@/data/website-preview";

const line = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

const skin = "#e9b48f";

type Inks = { m: string; d: string; p: string; w: string; s: string };

/** Small flat drawings for the sections of a preview website: m main, d dark, p pop, s soft, w white. */
const arts = {
  // Beauty
  dryer: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M52 50h16l-5 32H50z" fill={d} />
      <rect x="30" y="18" width="56" height="36" rx="18" fill={m} />
      <path d="M82 26l14-5v30l-14-5z" fill={d} />
      <circle cx="48" cy="36" r="9" fill={p} />
      <circle cx="48" cy="36" r="4" fill={w} />
    </>
  ),
  lipstick: ({ m, d, p }: Inks) => (
    <>
      <path d="M50 42V24l20-12v30z" fill={m} />
      <rect x="47" y="40" width="26" height="16" fill={p} />
      <rect x="43" y="54" width="34" height="28" rx="3" fill={d} />
    </>
  ),
  polish: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="40" y="8" width="16" height="36" rx="4" fill={d} />
      <rect x="30" y="42" width="36" height="40" rx="9" fill={m} />
      <path d="M37 52v18" stroke={w} strokeWidth="4" opacity=".7" {...line} />
      <circle cx="84" cy="70" r="12" fill={p} />
    </>
  ),
  comb: ({ m, d, p }: Inks) => (
    <>
      <rect x="22" y="20" width="76" height="16" rx="8" fill={m} />
      <path d="M30 36v28M39 36v28M48 36v28M57 36v28M66 36v28M75 36v28M84 36v28" stroke={d} strokeWidth="4" {...line} />
      <circle cx="90" cy="28" r="4" fill={p} />
    </>
  ),
  cream: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="28" y="40" width="64" height="40" rx="10" fill={m} />
      <rect x="24" y="24" width="72" height="18" rx="6" fill={d} />
      <rect x="42" y="52" width="36" height="14" rx="3" fill={w} />
      <circle cx="60" cy="59" r="4" fill={p} />
    </>
  ),
  veil: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M60 10c-30 0-36 34-42 74h84C96 44 90 10 60 10z" fill={m} />
      <path d="M60 18c-20 0-24 22-27 66h54c-3-44-7-66-27-66z" fill={d} />
      <ellipse cx="60" cy="42" rx="14" ry="17" fill={skin} />
      <path d="M38 84c2-18 10-24 22-24s20 6 22 24z" fill={p} />
      <circle cx="60" cy="24" r="4" fill={w} />
    </>
  ),
  // Health
  stethoscope: ({ m, d, p }: Inks) => (
    <>
      <path d="M38 12v20a16 16 0 0 0 32 0V12M54 48v12a16 16 0 0 0 32 0v-8" stroke={m} strokeWidth="6" {...line} />
      <circle cx="86" cy="44" r="10" fill={p} />
      <circle cx="86" cy="44" r="4" fill={d} />
    </>
  ),
  heart: ({ m, w }: Inks) => (
    <>
      <path d="M60 80C20 52 26 18 46 18c8 0 12 5 14 9 2-4 6-9 14-9 20 0 26 34-14 62z" fill={m} />
      <path d="M32 46h16l6-12 9 22 6-10h18" stroke={w} strokeWidth="4" {...line} />
    </>
  ),
  drop: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="60" cy="46" r="30" fill={p} />
      <circle cx="50" cy="42" r="3.5" fill={d} />
      <circle cx="70" cy="42" r="3.5" fill={d} />
      <path d="M50 54c5 7 15 7 20 0" stroke={d} strokeWidth="3.5" {...line} />
      <path d="M54 18c0-8 12-8 10 0" stroke={m} strokeWidth="5" {...line} />
      <circle cx="92" cy="20" r="10" fill={m} />
      <path d="M92 15v10M87 20h10" stroke={w} strokeWidth="3" {...line} />
    </>
  ),
  flask: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M50 12h20v24l20 36c3 6-1 10-6 10H36c-5 0-9-4-6-10l20-36z" fill={w} />
      <path d="M41 54h38l11 18c3 6-1 10-6 10H36c-5 0-9-4-6-10z" fill={m} />
      <rect x="46" y="8" width="28" height="7" rx="3.5" fill={d} />
      <circle cx="54" cy="68" r="4" fill={p} />
      <circle cx="68" cy="62" r="3" fill={w} />
    </>
  ),
  doctor: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M26 88c0-22 14-32 34-32s34 10 34 32z" fill={w} />
      <path d="M50 57l10 14 10-14v31H50z" fill={m} />
      <circle cx="60" cy="34" r="18" fill={skin} />
      <path d="M42 32c0-26 36-26 36 0-8-2-12-6-14-10-4 6-12 10-22 10z" fill={d} />
      <circle cx="84" cy="74" r="5" fill={p} />
    </>
  ),
  // Food
  bowl: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M44 20c-5-6 5-9 0-15M60 18c-5-6 5-9 0-15M76 20c-5-6 5-9 0-15" stroke={p} strokeWidth="3.5" {...line} />
      <ellipse cx="60" cy="42" rx="42" ry="13" fill={w} />
      <circle cx="46" cy="38" r="9" fill={p} />
      <circle cx="66" cy="36" r="10" fill="#4c8f4a" />
      <circle cx="80" cy="41" r="6" fill={d} />
      <path d="M18 43h84c0 24-16 38-42 38S18 67 18 43z" fill={m} />
    </>
  ),
  pizza: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="60" cy="45" r="38" fill={d} />
      <circle cx="60" cy="45" r="32" fill={p} />
      <circle cx="48" cy="34" r="6" fill={m} />
      <circle cx="72" cy="36" r="6" fill={m} />
      <circle cx="56" cy="58" r="6" fill={m} />
      <circle cx="76" cy="56" r="5" fill={m} />
      <path d="M60 45V13M60 45l28 16M60 45L32 61" stroke={w} strokeWidth="2.5" {...line} />
    </>
  ),
  cup: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M48 20c-5-6 5-9 0-15M64 20c-5-6 5-9 0-15" stroke={p} strokeWidth="3.5" {...line} />
      <path d="M80 36c20-4 20 24-2 22" stroke={m} strokeWidth="7" {...line} />
      <path d="M28 28h56v24c0 16-10 24-28 24S28 68 28 52z" fill={m} />
      <ellipse cx="56" cy="29" rx="28" ry="7" fill={w} />
      <ellipse cx="56" cy="30" rx="22" ry="4.5" fill={d} />
      <rect x="22" y="78" width="70" height="6" rx="3" fill={d} />
    </>
  ),
  cake: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M60 20v-8" stroke={p} strokeWidth="4" {...line} />
      <rect x="40" y="20" width="40" height="22" rx="5" fill={p} />
      <rect x="26" y="40" width="68" height="36" rx="6" fill={m} />
      <path d="M26 48c8 12 14 12 17 0 4 12 13 12 17 0 4 12 13 12 17 0 3 12 9 12 17 0v-6H26z" fill={w} />
      <rect x="16" y="76" width="88" height="6" rx="3" fill={d} />
    </>
  ),
  pot: ({ m, d, p }: Inks) => (
    <>
      <path d="M50 18c-5-6 5-9 0-14M70 18c-5-6 5-9 0-14" stroke={p} strokeWidth="3.5" {...line} />
      <path d="M14 46h14M92 46h14" stroke={d} strokeWidth="8" {...line} />
      <path d="M26 36h68v30c0 10-6 16-16 16H42c-10 0-16-6-16-16z" fill={m} />
      <rect x="20" y="28" width="80" height="10" rx="5" fill={p} />
      <circle cx="60" cy="24" r="5" fill={p} />
    </>
  ),
  table: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M60 0v14" stroke={d} strokeWidth="3" />
      <path d="M44 26a16 14 0 0 1 32 0z" fill={p} />
      <ellipse cx="60" cy="54" rx="40" ry="9" fill={w} />
      <path d="M60 60v22M46 84h28" stroke={d} strokeWidth="5" {...line} />
      <path d="M14 42v40M14 62h16v20M106 42v40M106 62H90v20" stroke={m} strokeWidth="6" {...line} />
      <circle cx="60" cy="48" r="5" fill={m} />
    </>
  ),
  // Shop
  bag: ({ m, d, p }: Inks) => (
    <>
      <path d="M44 34V24a16 16 0 0 1 32 0v10" stroke={d} strokeWidth="5" {...line} />
      <path d="M26 32h68l6 50H20z" fill={m} />
      <circle cx="60" cy="56" r="9" fill={p} />
    </>
  ),
  lamp: ({ m, d, p }: Inks) => (
    <>
      <path d="M44 10h32l14 36H30z" fill={p} />
      <path d="M60 46v32" stroke={d} strokeWidth="5" {...line} />
      <rect x="40" y="76" width="40" height="8" rx="4" fill={m} />
    </>
  ),
  plant: ({ m, d, p }: Inks) => (
    <>
      <path d="M60 54C30 50 28 24 34 14c18 6 28 20 26 40z" fill="#4c8f4a" />
      <path d="M60 54c28-2 34-22 30-34-18 2-32 16-30 34z" fill="#3b7a3f" />
      <path d="M60 54V26" stroke={d} strokeWidth="3" {...line} />
      <path d="M38 52h44l-6 32H44z" fill={m} />
      <rect x="34" y="48" width="52" height="9" rx="3" fill={p} />
    </>
  ),
  candle: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M60 8c10 12 6 20 0 20s-10-8 0-20z" fill={p} />
      <path d="M60 28v8" stroke={d} strokeWidth="3" {...line} />
      <rect x="36" y="36" width="48" height="46" rx="6" fill={m} />
      <rect x="44" y="50" width="32" height="18" rx="3" fill={w} />
    </>
  ),
  gift: ({ m, d, p }: Inks) => (
    <>
      <path d="M60 26C40 26 34 8 46 8c8 0 14 18 14 18s6-18 14-18c12 0 6 18-14 18z" stroke={d} strokeWidth="5" {...line} />
      <rect x="28" y="40" width="64" height="42" rx="4" fill={m} />
      <rect x="22" y="26" width="76" height="16" rx="4" fill={m} />
      <path d="M54 26h12v56H54z" fill={p} />
      <path d="M28 42h64" stroke={d} strokeWidth="2.5" opacity=".4" />
    </>
  ),
  clock: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="60" cy="45" r="36" fill={m} />
      <circle cx="60" cy="45" r="28" fill={w} />
      <path d="M60 45V26M60 45l14 8" stroke={d} strokeWidth="5" {...line} />
      <circle cx="60" cy="45" r="4" fill={p} />
    </>
  ),
  // Fitness
  dumbbell: ({ m, d, p }: Inks) => (
    <>
      <rect x="34" y="40" width="52" height="10" rx="3" fill={d} />
      <rect x="22" y="20" width="14" height="50" rx="5" fill={m} />
      <rect x="84" y="20" width="14" height="50" rx="5" fill={m} />
      <rect x="11" y="30" width="11" height="30" rx="4" fill={p} />
      <rect x="98" y="30" width="11" height="30" rx="4" fill={p} />
    </>
  ),
  bike: ({ m, d, p }: Inks) => (
    <>
      <circle cx="30" cy="60" r="18" stroke={m} strokeWidth="6" fill="none" />
      <circle cx="90" cy="60" r="18" stroke={m} strokeWidth="6" fill="none" />
      <path d="M30 60l16-30h32l12 30M46 30l14 30h-30M60 60l18-30M76 20h14M40 24h14" stroke={d} strokeWidth="5" {...line} />
      <circle cx="60" cy="60" r="6" fill={p} />
    </>
  ),
  yoga: ({ m, d, p }: Inks) => (
    <>
      <circle cx="60" cy="18" r="10" fill={p} />
      <path d="M60 32v26M60 38L34 58M60 38l26 20" stroke={m} strokeWidth="10" {...line} />
      <path d="M60 58c-14 0-26 6-32 14h64c-6-8-18-14-32-14z" fill={m} />
      <rect x="14" y="76" width="92" height="7" rx="3.5" fill={d} />
    </>
  ),
  // Travel
  bed: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="18" y="18" width="84" height="34" rx="8" fill={d} />
      <rect x="26" y="36" width="30" height="16" rx="5" fill={w} />
      <rect x="64" y="36" width="30" height="16" rx="5" fill={w} />
      <rect x="12" y="50" width="96" height="24" rx="5" fill={m} />
      <rect x="12" y="50" width="96" height="9" fill={p} />
      <path d="M18 74v10M102 74v10" stroke={d} strokeWidth="6" {...line} />
    </>
  ),
  sofa: ({ m, d, p }: Inks) => (
    <>
      <rect x="24" y="24" width="72" height="36" rx="10" fill={m} />
      <rect x="12" y="40" width="18" height="34" rx="8" fill={d} />
      <rect x="90" y="40" width="18" height="34" rx="8" fill={d} />
      <rect x="28" y="52" width="64" height="18" rx="5" fill={m} />
      <rect x="36" y="34" width="20" height="20" rx="4" fill={p} transform="rotate(-10 46 44)" />
      <path d="M26 74v9M94 74v9" stroke={d} strokeWidth="5" {...line} />
    </>
  ),
  pool: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="94" cy="18" r="10" fill={p} />
      <rect x="12" y="52" width="96" height="34" rx="9" fill={m} />
      <path d="M20 64c6-5 12-5 18 0s12 5 18 0 12-5 18 0 12 5 18 0M30 76c6-5 12-5 18 0s12 5 18 0 12-5 18 0" stroke={w} strokeWidth="3" {...line} />
      <path d="M36 52V22M14 26c6-16 38-16 44 0z" fill={p} stroke={d} strokeWidth="4" />
    </>
  ),
  beach: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="84" cy="24" r="15" fill={p} />
      <path d="M8 50h104v24a10 10 0 0 1-10 10H18A10 10 0 0 1 8 74z" fill={m} />
      <path d="M8 71c28-10 74-9 104 3a10 10 0 0 1-10 10H18A10 10 0 0 1 8 74z" fill={w} />
      <path d="M34 74c-2-22 0-34 8-46" stroke={d} strokeWidth="6" {...line} />
      <path d="M42 28c-20-8-30 2-32 12 12-8 22-8 32-12zM42 28c20-10 30 0 32 10-12-6-22-6-32-10zM42 28c-4-16 8-22 18-20-8 6-12 12-18 20z" fill="#4c8f4a" />
    </>
  ),
  hills: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="88" cy="22" r="12" fill={p} />
      <path d="M0 90L42 22l44 68z" fill={m} />
      <path d="M42 22l-13 21 10-3 6 6 9-5z" fill={w} />
      <path d="M44 90l38-48 38 48z" fill={d} />
    </>
  ),
  tower: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="24" y="30" width="32" height="56" fill={d} />
      <rect x="50" y="8" width="44" height="78" rx="3" fill={m} />
      <path d="M58 20h8v8h-8zM74 20h8v8h-8zM58 36h8v8h-8zM74 52h8v8h-8zM58 52h8v8h-8z" fill={w} />
      <path d="M74 36h8v8h-8zM32 40h7v7h-7zM32 56h7v7h-7z" fill={p} />
      <path d="M66 70h12v16H66z" fill={d} />
    </>
  ),
  // Celebrations
  mandap: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M16 30c10-26 78-26 88 0z" fill={m} />
      <path d="M16 30h88v6c-7 10-14 10-22 0-8 10-14 10-22 0-8 10-14 10-22 0-8 10-15 10-22 0z" fill={p} />
      <path d="M22 36v48M98 36v48" stroke={d} strokeWidth="6" {...line} />
      <rect x="42" y="58" width="36" height="16" rx="6" fill={w} />
      <rect x="10" y="80" width="100" height="7" rx="3" fill={d} />
      <circle cx="60" cy="9" r="5" fill={p} />
    </>
  ),
  balloon: ({ m, d, p }: Inks) => (
    <>
      <path d="M40 50c2 14 14 18 18 36M78 42c-2 20-16 22-20 44M60 40v46" stroke={d} strokeWidth="2.5" {...line} />
      <ellipse cx="38" cy="32" rx="17" ry="20" fill={m} />
      <ellipse cx="80" cy="26" rx="17" ry="20" fill={p} />
      <ellipse cx="60" cy="24" rx="15" ry="18" fill={d} />
    </>
  ),
  stage: ({ m, d, p }: Inks) => (
    <>
      <path d="M26 10L8 64h36zM94 10L76 64h36z" fill={p} opacity=".55" />
      <rect x="18" y="4" width="84" height="8" rx="4" fill={d} />
      <rect x="10" y="64" width="100" height="20" rx="4" fill={m} />
      <path d="M60 62V34M50 62h20" stroke={d} strokeWidth="4" {...line} />
      <circle cx="60" cy="28" r="7" fill={p} />
    </>
  ),
  couple: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="60" cy="40" r="36" fill={w} opacity=".5" />
      <circle cx="46" cy="36" r="11" fill={skin} />
      <circle cx="74" cy="32" r="11" fill={skin} />
      <path d="M34 34c0-18 24-18 24 0-8-2-16-2-24 0z" fill={d} />
      <path d="M62 30c0-18 24-18 24 0-8-4-16-4-24 0z" fill={d} />
      <path d="M26 88c0-26 8-38 20-38s18 12 18 38z" fill={m} />
      <path d="M58 88c0-30 6-42 17-42s19 12 19 42z" fill={p} />
    </>
  ),
  portrait: ({ m, d, p }: Inks) => (
    <>
      <circle cx="60" cy="44" r="34" fill={p} />
      <path d="M40 56c-4-44 44-44 40 0z" fill={d} />
      <ellipse cx="60" cy="42" rx="13" ry="16" fill={skin} />
      <path d="M30 90c0-20 12-28 30-28s30 8 30 28z" fill={m} />
      <path d="M46 36c4-12 24-12 28 0-10 0-18-2-28 0z" fill={d} />
    </>
  ),
  camera: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M44 24l6-10h20l6 10z" fill={d} />
      <rect x="16" y="22" width="88" height="56" rx="9" fill={m} />
      <circle cx="60" cy="50" r="22" fill={d} />
      <circle cx="60" cy="50" r="14" fill={p} />
      <circle cx="55" cy="45" r="4" fill={w} />
      <circle cx="92" cy="33" r="4" fill={w} />
    </>
  ),
  film: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="18" y="34" width="84" height="48" rx="6" fill={m} />
      <path d="M18 32l80-20 3 12-80 20z" fill={d} />
      <path d="M34 28l8 10M54 23l8 10M74 18l8 10" stroke={w} strokeWidth="5" />
      <path d="M52 48v22l20-11z" fill={p} />
    </>
  ),
  // Learning
  book: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M60 26C48 16 30 16 14 20v54c16-4 34-4 46 6 12-10 30-10 46-6V20c-16-4-34-4-46 6z" fill={m} />
      <path d="M60 28C50 20 34 20 22 22v44c12-2 28-2 38 6 10-8 26-8 38-6V22c-12-2-28-2-38 6z" fill={w} />
      <path d="M60 28v44" stroke={d} strokeWidth="3" />
      <path d="M32 34h16M32 44h16M72 34h16M72 44h10" stroke={p} strokeWidth="4" {...line} />
    </>
  ),
  board: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="12" y="10" width="96" height="58" rx="5" fill={d} />
      <path d="M26 52l14-24 14 24zM68 30h26M68 42h18M68 54h22" stroke={w} strokeWidth="4" {...line} />
      <path d="M40 68l-8 18M80 68l8 18" stroke={m} strokeWidth="5" {...line} />
      <circle cx="40" cy="46" r="4" fill={p} />
    </>
  ),
  chat: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M20 12h54a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H42L28 62V50h-8a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z" fill={m} />
      <path d="M50 56h38a8 8 0 0 0 4-1V38h6a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-4v10L82 74H58a8 8 0 0 1-8-8z" fill={p} />
      <path d="M26 25h40M26 36h26" stroke={w} strokeWidth="4.5" {...line} />
      <path d="M62 65h30" stroke={d} strokeWidth="4" {...line} />
    </>
  ),
  // Fashion
  tee: ({ m, d, p }: Inks) => (
    <>
      <path d="M44 10L14 26l10 22 12-5v41h48V43l12 5 10-22-30-16c-4 11-28 11-32 0z" fill={m} />
      <path d="M44 10c4 11 28 11 32 0l-5-2c-4 7-18 7-22 0z" fill={d} />
      <rect x="48" y="40" width="24" height="18" rx="3" fill={p} />
    </>
  ),
  jacket: ({ m, d, p }: Inks) => (
    <>
      <path d="M44 8L20 20 10 72l14 4 8-28v36h56V48l8 28 14-4-10-52L76 8z" fill={m} />
      <path d="M44 8l16 20L76 8 68 5H52z" fill={d} />
      <path d="M60 28v56" stroke={p} strokeWidth="4" />
      <path d="M38 60h12M70 60h12" stroke={d} strokeWidth="4" {...line} />
    </>
  ),
  shoe: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M12 28c8 8 18 8 26 0l26 22c10 6 30 4 42 14v8H12z" fill={m} />
      <path d="M12 46c12 2 20 8 26 22H12z" fill={d} />
      <rect x="8" y="68" width="102" height="12" rx="6" fill={w} />
      <path d="M44 38l-8 8M53 45l-8 8M62 52l-7 7" stroke={p} strokeWidth="4" {...line} />
    </>
  ),
  cap: ({ m, d, p }: Inks) => (
    <>
      <path d="M22 58c0-28 16-42 38-42s38 14 38 42z" fill={m} />
      <path d="M20 56h58c20 0 32 6 34 16-20-4-60-4-92-4z" fill={d} />
      <path d="M60 16v40" stroke={d} strokeWidth="2.5" opacity=".5" />
      <circle cx="60" cy="14" r="4" fill={p} />
      <rect x="46" y="34" width="22" height="13" rx="3" fill={p} />
    </>
  ),
  // Jewellery
  ring: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="60" cy="58" r="24" stroke={p} strokeWidth="8" fill="none" />
      <path d="M44 12h32l10 11-26 22-26-22z" fill={w} />
      <path d="M44 12L34 23h17zM76 12l10 11H69zM51 23h18l-9 22z" fill={m} />
      <path d="M52 42h16" stroke={d} strokeWidth="4" {...line} />
    </>
  ),
  necklace: ({ m, d, p, w }: Inks) => (
    <>
      <path d="M22 8c0 34 16 50 38 50S98 42 98 8" stroke={p} strokeWidth="5" {...line} />
      <circle cx="36" cy="44" r="5" fill={w} />
      <circle cx="84" cy="44" r="5" fill={w} />
      <path d="M60 54l13 14-13 17-13-17z" fill={m} />
      <path d="M60 54l5 14-5 17-5-17z" fill={d} opacity=".45" />
    </>
  ),
  earring: ({ m, p, w }: Inks) => (
    <>
      {[36, 84].map((x) => (
        <g key={x}>
          <circle cx={x} cy="16" r="7" fill={w} />
          <path d={`M${x} 23v8`} stroke={p} strokeWidth="4" />
          <path d={`M${x - 17} 58c0-36 34-36 34 0z`} fill={p} />
          <circle cx={x} cy="48" r="5" fill={m} />
          <circle cx={x - 12} cy="65" r="4" fill={m} />
          <circle cx={x} cy="68" r="5" fill={m} />
          <circle cx={x + 12} cy="65" r="4" fill={m} />
        </g>
      ))}
    </>
  ),
  bangle: ({ m, p, w }: Inks) => (
    <>
      <ellipse cx="60" cy="58" rx="36" ry="22" stroke={m} strokeWidth="8" fill="none" />
      <ellipse cx="60" cy="38" rx="36" ry="22" stroke={p} strokeWidth="9" fill="none" />
      <circle cx="30" cy="51" r="4" fill={w} />
      <circle cx="60" cy="60" r="4" fill={w} />
      <circle cx="90" cy="51" r="4" fill={w} />
    </>
  ),
  // Property
  house: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="28" y="42" width="64" height="42" fill={w} />
      <path d="M16 46L60 10l44 36z" fill={m} />
      <rect x="52" y="58" width="16" height="26" fill={d} />
      <rect x="34" y="54" width="13" height="13" fill={p} />
      <rect x="73" y="54" width="13" height="13" fill={p} />
    </>
  ),
  villa: ({ m, d, p, w }: Inks) => (
    <>
      <rect x="44" y="18" width="52" height="32" fill={m} />
      <rect x="38" y="12" width="64" height="8" rx="2" fill={d} />
      <rect x="20" y="50" width="80" height="34" fill={w} />
      <rect x="14" y="46" width="92" height="7" rx="2" fill={d} />
      <rect x="52" y="26" width="36" height="16" fill={p} />
      <rect x="28" y="60" width="28" height="16" fill={p} />
      <rect x="72" y="60" width="14" height="24" fill={m} />
      <circle cx="10" cy="70" r="10" fill="#4c8f4a" />
    </>
  ),
  key: ({ m, d, p, w }: Inks) => (
    <>
      <circle cx="40" cy="34" r="22" fill={p} />
      <circle cx="40" cy="34" r="9" fill={w} />
      <path d="M55 48l34 30M78 68l9-9M68 59l7-7" stroke={m} strokeWidth="9" {...line} />
      <path d="M92 12l16 13v15H76V25z" fill={d} />
    </>
  ),
  // Apps
  chart: ({ m, d, p, w, s }: Inks) => (
    <>
      <rect x="10" y="8" width="100" height="74" rx="9" fill={w} />
      <path d="M22 70V52h12v18zM40 70V40h12v30zM58 70V46h12v24z" fill={m} />
      <path d="M76 70V28h12v42z" fill={p} />
      <path d="M22 38l24-12 18 8 30-18" stroke={d} strokeWidth="3.5" {...line} />
      <path d="M20 74h78" stroke={s} strokeWidth="3" />
    </>
  ),
  check: ({ m, d, p, w, s }: Inks) => (
    <>
      <rect x="18" y="6" width="84" height="78" rx="10" fill={w} />
      {[22, 44, 66].map((y, i) => (
        <g key={y}>
          <rect x="28" y={y - 7} width="14" height="14" rx="4" fill={i === 2 ? s : i === 1 ? p : m} />
          {i < 2 ? <path d={`M31 ${y}l3 3 5-6`} stroke={i === 1 ? d : w} strokeWidth="2.5" {...line} /> : null}
          <path d={`M50 ${y}h${i === 1 ? 28 : 40}`} stroke={i === 2 ? s : d} strokeWidth="5" {...line} />
        </g>
      ))}
    </>
  ),
};

export type ArtName = keyof typeof arts;

export function Art({ name, palette }: { name: ArtName; palette: Palette }) {
  return (
    <svg viewBox="0 0 120 90" className="block h-full w-full" aria-hidden="true" focusable="false">
      {arts[name]({ m: palette.main, d: palette.dark, p: palette.pop, s: palette.soft, w: "#ffffff" })}
    </svg>
  );
}
