import type { ReactNode } from "react";
import type { BusinessType, Palette } from "@/data/website-preview";

/** Simple drawings for each business type, coloured with the chosen palette. */
export function Scene({ type, palette }: { type: BusinessType; palette: Palette }) {
  const { main, dark, soft, pop } = palette;
  const w = "#ffffff";

  const scenes: Record<BusinessType, ReactNode> = {
    salon: (
      <>
        <ellipse cx="200" cy="290" rx="150" ry="12" fill={dark} opacity=".18" />
        <ellipse cx="200" cy="112" rx="76" ry="92" fill={pop} />
        <ellipse cx="200" cy="112" rx="64" ry="80" fill={w} />
        <path d="M152 150 226 42M176 168l74-106" stroke={soft} strokeWidth="10" strokeLinecap="round" />
        <rect x="70" y="216" width="260" height="16" rx="8" fill={dark} />
        <path d="M92 232v56M308 232v56" stroke={dark} strokeWidth="10" strokeLinecap="round" />
        <rect x="92" y="160" width="26" height="56" rx="7" fill={main} />
        <rect x="99" y="146" width="12" height="16" rx="3" fill={dark} />
        <rect x="126" y="180" width="22" height="36" rx="6" fill={pop} />
        <path d="M262 216c0-26 8-38 24-38s24 12 24 38z" fill={main} />
        <path d="M286 178c-4-26-18-36-30-38 2 18 12 34 30 38zm0 0c2-30 16-42 32-46 0 22-10 40-32 46z" fill={dark} />
      </>
    ),
    clinic: (
      <>
        <ellipse cx="200" cy="290" rx="160" ry="12" fill={dark} opacity=".18" />
        <rect x="84" y="96" width="232" height="192" rx="12" fill={w} />
        <rect x="84" y="96" width="232" height="38" rx="12" fill={main} />
        <rect x="156" y="42" width="88" height="88" rx="22" fill={dark} />
        <path d="M200 62v48M176 86h48" stroke={w} strokeWidth="16" strokeLinecap="round" />
        <rect x="106" y="156" width="46" height="42" rx="6" fill={soft} />
        <rect x="248" y="156" width="46" height="42" rx="6" fill={soft} />
        <rect x="106" y="214" width="46" height="42" rx="6" fill={soft} />
        <rect x="248" y="214" width="46" height="42" rx="6" fill={soft} />
        <path d="M168 288v-96a32 32 0 0 1 64 0v96z" fill={main} />
        <circle cx="222" cy="240" r="4" fill={w} />
        <path d="M52 288c-22-22-16-60 8-78 22 20 26 56 8 78zM348 288c-20-20-14-52 8-68 20 18 22 50 6 68z" fill={main} opacity=".75" />
      </>
    ),
    restaurant: (
      <>
        <ellipse cx="200" cy="284" rx="160" ry="14" fill={dark} opacity=".18" />
        <ellipse cx="200" cy="264" rx="150" ry="18" fill={w} />
        <path d="M86 168h228c0 60-46 98-114 98S86 228 86 168z" fill={main} />
        <ellipse cx="200" cy="168" rx="114" ry="26" fill={dark} />
        <ellipse cx="200" cy="164" rx="98" ry="18" fill={pop} />
        <circle cx="162" cy="156" r="17" fill={w} />
        <circle cx="162" cy="156" r="8" fill={pop} />
        <path d="M214 166c4-30 30-40 52-32-4 22-26 36-52 32z" fill="#4c8f4a" />
        <circle cx="206" cy="152" r="12" fill="#d84a38" />
        <path d="M160 112c-14-18 14-28 0-48M200 104c-14-18 14-28 0-48M240 112c-14-18 14-28 0-48" stroke={main} strokeWidth="7" fill="none" strokeLinecap="round" opacity=".55" />
      </>
    ),
    store: (
      <>
        <ellipse cx="200" cy="290" rx="164" ry="12" fill={dark} opacity=".18" />
        <rect x="70" y="120" width="260" height="168" rx="8" fill={w} />
        <rect x="92" y="164" width="112" height="86" rx="6" fill={soft} />
        <rect x="226" y="164" width="76" height="124" rx="6" fill={dark} />
        <circle cx="238" cy="230" r="4" fill={pop} />
        <path d="M112 250v-34h30v34zM154 250v-48h34v48z" fill={main} />
        <path d="M119 216c0-14 16-14 16 0M162 202c0-16 18-16 18 0" stroke={dark} strokeWidth="4" fill="none" />
        <path d="M66 72h268l20 56H46z" fill={main} />
        <path d="M120 72h53l-4 56h-62zM227 72h53l13 56h-62z" fill={w} />
        <path d="M46 128a31 22 0 0 0 61 0 31 22 0 0 0 62 0 31 22 0 0 0 62 0 31 22 0 0 0 62 0 31 22 0 0 0 61 0z" fill={dark} />
        <rect x="140" y="34" width="120" height="28" rx="8" fill={pop} />
      </>
    ),
    gym: (
      <>
        <ellipse cx="200" cy="286" rx="164" ry="13" fill={dark} opacity=".2" />
        <g transform="rotate(-14 200 140)">
          <rect x="96" y="130" width="208" height="20" rx="8" fill={dark} />
          <rect x="76" y="76" width="32" height="128" rx="12" fill={main} />
          <rect x="50" y="96" width="24" height="88" rx="10" fill={dark} />
          <rect x="292" y="76" width="32" height="128" rx="12" fill={main} />
          <rect x="326" y="96" width="24" height="88" rx="10" fill={dark} />
          <path d="M84 90v100M300 90v100" stroke={w} strokeWidth="4" strokeLinecap="round" opacity=".5" />
        </g>
        <path d="M232 222c0-34 52-34 52 0" stroke={dark} strokeWidth="12" fill="none" />
        <circle cx="258" cy="250" r="36" fill={pop} />
        <circle cx="258" cy="250" r="15" fill={w} />
        <rect x="104" y="226" width="34" height="58" rx="9" fill={w} />
        <rect x="111" y="214" width="20" height="14" rx="4" fill={main} />
      </>
    ),
    hotel: (
      <>
        <ellipse cx="200" cy="290" rx="164" ry="12" fill={dark} opacity=".18" />
        <circle cx="312" cy="70" r="30" fill={pop} />
        <rect x="118" y="52" width="164" height="236" rx="10" fill={main} />
        <rect x="80" y="150" width="40" height="138" fill={dark} />
        <rect x="280" y="130" width="44" height="158" fill={dark} />
        {[78, 120, 162].map((y) =>
          [138, 184, 230].map((x, i) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="32" height="28" rx="4" fill={(i + y) % 4 === 0 ? pop : w} />
          )),
        )}
        <path d="M172 288v-44a28 28 0 0 1 56 0v44z" fill={w} />
        <rect x="156" y="208" width="88" height="12" rx="6" fill={dark} />
        <path d="M50 288c4-40 2-58-2-76" stroke={dark} strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M48 212c-20-16-36-8-42 6 16-6 28-6 42-6zm0 0c-8-24-26-28-38-22 16 4 26 12 38 22zm0 0c6-24 24-30 38-24-16 4-28 12-38 24zm0 0c22-12 36-4 42 10-16-8-28-10-42-10z" fill="#4c8f4a" />
      </>
    ),
    events: (
      <>
        <ellipse cx="200" cy="290" rx="160" ry="12" fill={dark} opacity=".18" />
        <path d="M94 288V156a106 106 0 0 1 212 0v132" fill={w} stroke={main} strokeWidth="12" />
        <path d="M200 50v0M150 288c0-60 10-120 50-160 40 40 50 100 50 160z" fill={soft} />
        {[
          [96, 190, 17], [98, 150, 21], [116, 108, 19], [148, 74, 22], [190, 56, 18], [232, 64, 21], [272, 92, 18], [296, 130, 22], [304, 176, 17],
        ].map(([x, y, r], i) => (
          <g key={x}>
            <circle cx={x} cy={y} r={r} fill={i % 2 ? main : pop} />
            <circle cx={x} cy={y} r={r / 2.6} fill={w} />
          </g>
        ))}
        <rect x="160" y="234" width="80" height="54" rx="6" fill={main} />
        <rect x="174" y="202" width="52" height="34" rx="5" fill={pop} />
        <path d="M200 200c-18-14-12-28 0-20 12-8 18 6 0 20z" fill={dark} />
      </>
    ),
    coaching: (
      <>
        <ellipse cx="200" cy="288" rx="150" ry="12" fill={dark} opacity=".18" />
        <rect x="96" y="246" width="208" height="38" rx="8" fill={main} />
        <rect x="112" y="253" width="192" height="24" fill={w} />
        <rect x="114" y="208" width="184" height="38" rx="8" fill={pop} />
        <rect x="114" y="215" width="168" height="24" fill={w} />
        <rect x="102" y="170" width="190" height="38" rx="8" fill={dark} />
        <rect x="118" y="177" width="174" height="24" fill={w} />
        <path d="M144 104v42c0 30 112 30 112 0v-42z" fill={main} />
        <path d="M200 42 330 94 200 146 70 94z" fill={dark} />
        <path d="M200 94l96 16v44" stroke={pop} strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="296" cy="162" r="10" fill={pop} />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 400 320" className="block h-full w-full" aria-hidden="true" focusable="false">
      {scenes[type]}
    </svg>
  );
}
