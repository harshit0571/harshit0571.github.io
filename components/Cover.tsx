import type { Cover as CoverKind } from "@/lib/content";

// Flat, poster-style illustrations for project cards. All share one language:
// 3px ink outlines, palette fills, a hard offset shadow, and a sparkle doodle.

const INK = "#141414";
const SUN = "#FFD23F";
const SKY = "#9DC1F5";
const COBALT = "#3B5BDB";
const TOMATO = "#F0543C";
const MINT = "#7FD8B4";
const LILAC = "#C9B6FF";
const W = "#FFFFFF";

const s = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

function Box({ x, y, w, h, r = 12, fill = W, shadow = true }: { x: number; y: number; w: number; h: number; r?: number; fill?: string; shadow?: boolean }) {
  return (
    <g>
      {shadow && <rect x={x + 5} y={y + 5} width={w} height={h} rx={r} fill={INK} />}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} {...s} />
    </g>
  );
}

function Lines({ x, y, w, n = 3, gap = 12, fill = "#d9d9d9" }: { x: number; y: number; w: number; n?: number; gap?: number; fill?: string }) {
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={x} y={y + i * gap} width={i === n - 1 ? w * 0.6 : w} height={6} rx={3} fill={fill} />
      ))}
    </g>
  );
}

function Sparkle({ x, y, r = 12, fill = W }: { x: number; y: number; r?: number; fill?: string }) {
  const k = r * 0.28;
  return (
    <path
      d={`M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r}Z`}
      fill={fill}
      {...s}
      strokeWidth={2.5}
    />
  );
}

function Phone({ x, y, children }: { x: number; y: number; children?: React.ReactNode }) {
  return (
    <g>
      <Box x={x} y={y} w={96} h={170} r={18} />
      <rect x={x + 34} y={y + 10} width={28} height={6} rx={3} fill={INK} />
      {children}
    </g>
  );
}

const art: Record<CoverKind, React.ReactNode> = {
  rag: (
    <g>
      <Box x={40} y={26} w={210} h={150} />
      <rect x={40} y={26} width={210} height={28} rx={12} fill={COBALT} {...s} />
      <circle cx={58} cy={40} r={5} fill={W} />
      <rect x={70} y={36} width={60} height={8} rx={4} fill={W} />
      <rect x={150} y={66} width={86} height={26} rx={13} fill={COBALT} {...s} />
      <rect x={162} y={76} width={60} height={6} rx={3} fill={W} />
      <rect x={54} y={102} width={130} height={46} rx={14} fill={SUN} {...s} />
      <Lines x={66} y={113} w={104} n={2} fill={INK} />
      <rect x={54} y={154} width={34} height={14} rx={7} fill={W} {...s} strokeWidth={2} />
      <text x={71} y={165} fontSize={9} fontWeight={700} textAnchor="middle" fill={INK}>[1]</text>
      <rect x={94} y={154} width={34} height={14} rx={7} fill={W} {...s} strokeWidth={2} />
      <text x={111} y={165} fontSize={9} fontWeight={700} textAnchor="middle" fill={INK}>[2]</text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {i < 3 && <line x1={270 + 0} y1={44 + i * 38} x2={270} y2={44 + (i + 1) * 38} {...s} />}
          <circle cx={270} cy={44 + i * 38} r={11} fill={i === 3 ? TOMATO : i === 2 ? SUN : W} {...s} />
        </g>
      ))}
      <Sparkle x={26} y={186} r={11} fill={SUN} />
    </g>
  ),
  search: (
    <g>
      <g transform="rotate(-8 120 110)"><Box x={50} y={40} w={120} h={140} fill={W} /></g>
      <g transform="rotate(4 140 100)"><Box x={80} y={30} w={120} h={140} fill={W} /><Lines x={96} y={52} w={88} n={6} gap={14} /></g>
      <circle cx={200} cy={120} r={44} fill={SKY} fillOpacity={0.6} {...s} strokeWidth={6} />
      <line x1={232} y1={152} x2={272} y2={186} stroke={INK} strokeWidth={14} strokeLinecap="round" />
      <rect x={226} y={26} width={70} height={30} rx={15} fill={TOMATO} {...s} />
      <text x={261} y={46} fontSize={14} fontWeight={800} textAnchor="middle" fill={W}>10K+</text>
      <Sparkle x={40} y={30} r={11} fill={SUN} />
    </g>
  ),
  corpus: (
    <g>
      <Box x={36} y={24} w={130} h={160} />
      <rect x={52} y={38} width={70} height={8} rx={4} fill={INK} />
      {[0, 1, 2, 3, 4].map((r) => (
        <g key={r}>
          <text x={52} y={72 + r * 24} fontSize={11} fontWeight={700} fill={INK}>{r + 1}.</text>
          {[0, 1, 2, 3].map((c) => (
            <circle key={c} cx={80 + c * 20} cy={68 + r * 24} r={7} fill={(r + c * 2) % 4 === 1 ? INK : W} {...s} strokeWidth={2} />
          ))}
        </g>
      ))}
      <Box x={186} y={58} w={100} h={120} />
      {[40, 70, 52, 88].map((h, i) => (
        <rect key={i} x={198 + i * 21} y={164 - h} width={14} height={h} rx={3} fill={[COBALT, TOMATO, MINT, COBALT][i]} {...s} strokeWidth={2} />
      ))}
      <Sparkle x={262} y={34} r={13} fill={W} />
    </g>
  ),
  doc: (
    <g>
      <Box x={30} y={40} w={92} h={120} />
      <path d="M96 40 L122 66 L96 66 Z" fill={SUN} {...s} />
      <rect x={42} y={82} width={44} height={20} rx={5} fill={TOMATO} {...s} strokeWidth={2} />
      <text x={64} y={97} fontSize={11} fontWeight={800} textAnchor="middle" fill={W}>PDF</text>
      <Lines x={42} y={114} w={66} n={3} />
      <path d="M134 100 H164" {...s} strokeWidth={4} />
      <path d="M156 90 L168 100 L156 110" fill="none" {...s} strokeWidth={4} />
      {["Auth", "Payments", "Admin"].map((t, i) => (
        <g key={t}>
          <Box x={178} y={34 + i * 48} w={112} h={36} r={10} />
          <text x={190} y={57 + i * 48} fontSize={12} fontWeight={700} fill={INK}>{t}</text>
          <rect x={248} y={42 + i * 48} width={34} height={20} rx={10} fill={[SUN, MINT, SKY][i]} {...s} strokeWidth={2} />
          <text x={265} y={56 + i * 48} fontSize={10} fontWeight={800} textAnchor="middle" fill={INK}>{["12h", "20h", "8h"][i]}</text>
        </g>
      ))}
    </g>
  ),
  crypto: (
    <g>
      <Box x={150} y={92} w={138} h={88} r={16} fill={COBALT} />
      <rect x={236} y={118} width={52} height={36} rx={10} fill={SKY} {...s} />
      <circle cx={256} cy={136} r={6} fill={INK} />
      <text x={168} y={124} fontSize={13} fontWeight={800} fill={W}>{"</>"}</text>
      <text x={168} y={146} fontSize={10} fontWeight={700} fill={W} opacity={0.85}>cyg.checkout()</text>
      <circle cx={92} cy={102} r={58} fill={INK} />
      <circle cx={86} cy={96} r={58} fill={SUN} {...s} />
      <circle cx={86} cy={96} r={44} fill="none" {...s} strokeDasharray="4 6" />
      <text x={86} y={116} fontSize={56} fontWeight={900} textAnchor="middle" fill={INK}>₿</text>
      <circle cx={196} cy={52} r={30} fill={INK} />
      <circle cx={192} cy={48} r={30} fill={LILAC} {...s} />
      <path d="M192 28 L204 48 L192 56 L180 48 Z M180 51 L192 58 L204 51 L192 68 Z" fill={INK} />
      <Sparkle x={268} y={36} r={13} fill={W} />
      <Sparkle x={30} y={178} r={9} fill={W} />
    </g>
  ),
  health: (
    <g>
      <Phone x={112} y={16}>
        <path d="M160 62 C150 50 132 58 140 72 L160 90 L180 72 C188 58 170 50 160 62Z" fill={TOMATO} {...s} strokeWidth={2.5} />
        <path d="M124 118 H140 L148 102 L158 134 L166 112 L174 118 H196" fill="none" {...s} />
        {[18, 30, 22, 38].map((h, i) => (
          <rect key={i} x={128 + i * 18} y={172 - h} width={12} height={h} rx={3} fill={[MINT, SUN, MINT, COBALT][i]} {...s} strokeWidth={2} />
        ))}
      </Phone>
      <Box x={36} y={54} w={60} h={60} r={30} fill={SUN} />
      <text x={66} y={90} fontSize={13} fontWeight={800} textAnchor="middle" fill={INK}>72</text>
      <Box x={232} y={110} w={62} h={40} r={12} fill={W} />
      <Lines x={242} y={120} w={42} n={2} fill={INK} />
      <Sparkle x={254} y={46} r={13} fill={W} />
    </g>
  ),
  kyc: (
    <g>
      <Phone x={42} y={16}>
        <rect x={54} y={40} width={72} height={46} rx={8} fill={SUN} {...s} strokeWidth={2.5} />
        <circle cx={72} cy={60} r={9} fill={W} {...s} strokeWidth={2} />
        <rect x={86} y={54} width={32} height={5} rx={2.5} fill={INK} />
        <rect x={86} y={64} width={22} height={5} rx={2.5} fill={INK} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={62} cy={108 + i * 22} r={7} fill={i < 2 ? MINT : W} {...s} strokeWidth={2} />
            <rect x={76} y={105 + i * 22} width={44} height={6} rx={3} fill="#d9d9d9" />
          </g>
        ))}
      </Phone>
      <Box x={168} y={30} w={120} h={76} fill={W} />
      <circle cx={196} cy={60} r={14} fill={SKY} {...s} />
      <Lines x={218} y={52} w={56} n={2} fill={INK} />
      <rect x={180} y={84} width={96} height={10} rx={5} fill={COBALT} />
      <circle cx={244} cy={152} r={30} fill={INK} />
      <circle cx={240} cy={148} r={30} fill={MINT} {...s} />
      <path d="M226 148 L236 158 L256 138" fill="none" {...s} strokeWidth={5} />
    </g>
  ),
  chat: (
    <g>
      <circle cx={60} cy={60} r={26} fill={SUN} {...s} />
      <path d="M44 52 Q60 30 76 52" fill={INK} />
      <circle cx={53} cy={62} r={3} fill={INK} /><circle cx={67} cy={62} r={3} fill={INK} />
      <path d="M52 72 Q60 78 68 72" fill="none" {...s} strokeWidth={2.5} />
      <Box x={96} y={30} w={190} h={60} r={18} />
      <text x={112} y={58} fontSize={13} fontWeight={700} fill={INK}>“Ask me anything</text>
      <text x={112} y={76} fontSize={13} fontWeight={700} fill={INK}>about my era.”</text>
      <Box x={40} y={118} w={170} h={52} r={18} fill={COBALT} />
      <Lines x={58} y={134} w={130} n={2} fill={W} />
      <circle cx={246} cy={144} r={24} fill={TOMATO} {...s} />
      <circle cx={239} cy={140} r={3} fill={INK} /><circle cx={253} cy={140} r={3} fill={INK} />
      <path d="M238 152 Q246 158 254 152" fill="none" {...s} strokeWidth={2.5} />
      <Sparkle x={290} y={110} r={10} fill={W} />
    </g>
  ),
  genius: (
    <g>
      {[
        [40, 28, SUN, "img"],
        [130, 28, SKY, "code"],
        [40, 112, MINT, "music"],
        [130, 112, TOMATO, "video"],
      ].map(([x, y, f, k]) => (
        <g key={k as string}>
          <Box x={x as number} y={y as number} w={76} h={68} r={14} fill={f as string} />
          {k === "img" && <path d={`M${(x as number) + 14} ${(y as number) + 54} L${(x as number) + 32} ${(y as number) + 30} L${(x as number) + 46} ${(y as number) + 46} L${(x as number) + 54} ${(y as number) + 38} L${(x as number) + 64} ${(y as number) + 54}Z`} fill={W} {...s} strokeWidth={2.5} />}
          {k === "code" && <text x={(x as number) + 38} y={(y as number) + 44} fontSize={20} fontWeight={900} textAnchor="middle" fill={INK}>{"</>"}</text>}
          {k === "music" && <text x={(x as number) + 38} y={(y as number) + 48} fontSize={30} fontWeight={900} textAnchor="middle" fill={INK}>♪</text>}
          {k === "video" && <path d={`M${(x as number) + 30} ${(y as number) + 20} L${(x as number) + 52} ${(y as number) + 34} L${(x as number) + 30} ${(y as number) + 48}Z`} fill={W} {...s} strokeWidth={2.5} />}
        </g>
      ))}
      <Sparkle x={256} y={96} r={34} fill={SUN} />
      <Sparkle x={282} y={40} r={13} fill={W} />
      <Sparkle x={240} y={170} r={10} fill={W} />
    </g>
  ),
  bracket: (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={24} y={22 + i * 42} w={72} h={28} r={8} fill={[SUN, W, SKY, W][i]} shadow={false} />
        </g>
      ))}
      <path d="M96 36 H116 V78 H96 M116 57 H136" fill="none" {...s} />
      <path d="M96 120 H116 V162 H96 M116 141 H136" fill="none" {...s} />
      <Box x={136} y={44} w={72} h={28} r={8} fill={SUN} shadow={false} />
      <Box x={136} y={128} w={72} h={28} r={8} fill={SKY} shadow={false} />
      <path d="M208 58 H226 V142 H208 M226 100 H236" fill="none" {...s} />
      <path d="M246 70 H290 V92 C290 112 276 122 268 122 C260 122 246 112 246 92 Z" fill={SUN} {...s} />
      <path d="M246 78 C232 78 232 100 248 102 M290 78 C304 78 304 100 288 102" fill="none" {...s} />
      <rect x={262} y={122} width={12} height={20} fill={SUN} {...s} />
      <rect x={250} y={142} width={36} height={12} rx={3} fill={INK} />
      <Sparkle x={300} y={44} r={10} fill={W} />
    </g>
  ),
  image: (
    <g>
      <Box x={40} y={30} w={180} h={140} fill={W} />
      <rect x={54} y={44} width={152} height={112} rx={6} fill={SKY} {...s} />
      <circle cx={170} cy={74} r={14} fill={SUN} {...s} />
      <path d="M54 156 L104 96 L134 128 L156 108 L206 156 Z" fill={MINT} {...s} />
      <g transform="rotate(35 250 100)">
        <rect x={240} y={40} width={20} height={90} rx={6} fill={TOMATO} {...s} />
        <rect x={240} y={124} width={20} height={14} fill={W} {...s} />
        <path d="M240 138 H260 L254 168 Q250 176 246 168 Z" fill={INK} />
      </g>
      <Sparkle x={34} y={182} r={10} fill={SUN} />
    </g>
  ),
  scrape: (
    <g>
      <Box x={30} y={26} w={170} h={150} />
      <rect x={30} y={26} width={170} height={24} rx={12} fill={SUN} {...s} />
      {[0, 1, 2].map((i) => <circle key={i} cx={46 + i * 14} cy={38} r={4} fill={INK} />)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={44 + (i % 2) * 76} y={62 + Math.floor(i / 2) * 54} width={66} height={44} rx={8} fill={W} {...s} strokeWidth={2} />
          <rect x={52 + (i % 2) * 76} y={70 + Math.floor(i / 2) * 54} width={20} height={20} rx={4} fill={[TOMATO, SKY, MINT, LILAC][i]} />
          <rect x={52 + (i % 2) * 76} y={94 + Math.floor(i / 2) * 54} width={42} height={5} rx={2.5} fill={INK} />
        </g>
      ))}
      <path d="M208 100 H230" {...s} strokeWidth={4} />
      <path d="M222 90 L234 100 L222 110" fill="none" {...s} strokeWidth={4} />
      <Box x={240} y={56} w={64} h={92} r={12} fill={INK} shadow={false} />
      <text x={272} y={92} fontSize={22} fontWeight={900} textAnchor="middle" fill={SUN}>{"{ }"}</text>
      <rect x={252} y={106} width={40} height={5} rx={2.5} fill={W} />
      <rect x={252} y={118} width={28} height={5} rx={2.5} fill={W} />
    </g>
  ),
  api: (
    <g>
      <path d="M40 74 L110 44 L180 74 L110 104 Z" fill={INK} {...s} />
      <path d="M70 88 V122 Q110 142 150 122 V88" fill={COBALT} {...s} />
      <path d="M180 74 V112" {...s} />
      <circle cx={180} cy={116} r={6} fill={SUN} {...s} strokeWidth={2} />
      {[
        ["GET", "/courses", MINT],
        ["POST", "/enroll", SUN],
        ["GET", "/progress", SKY],
      ].map(([m, p, f], i) => (
        <g key={p}>
          <Box x={168 + (i === 1 ? -26 : 0)} y={20 + i * 56} w={130} h={34} r={17} />
          <rect x={174 + (i === 1 ? -26 : 0)} y={26 + i * 56} width={44} height={22} rx={11} fill={f} {...s} strokeWidth={2} />
          <text x={196 + (i === 1 ? -26 : 0)} y={41 + i * 56} fontSize={10} fontWeight={800} textAnchor="middle" fill={INK}>{m}</text>
          <text x={226 + (i === 1 ? -26 : 0)} y={42 + i * 56} fontSize={12} fontWeight={700} fill={INK}>{p}</text>
        </g>
      ))}
      <Sparkle x={40} y={170} r={12} fill={W} />
    </g>
  ),
  mail: (
    <g>
      <path d="M30 70 Q80 40 120 80" fill="none" {...s} strokeDasharray="6 8" />
      <path d="M40 140 Q90 170 140 120" fill="none" {...s} strokeDasharray="6 8" />
      <Box x={120} y={54} w={160} h={110} r={10} fill={W} />
      <path d="M120 64 L200 120 L280 64" fill="none" {...s} />
      <path d="M120 164 L180 112 M280 164 L220 112" fill="none" {...s} />
      <circle cx={272} cy={56} r={20} fill={TOMATO} {...s} />
      <text x={272} y={62} fontSize={14} fontWeight={800} textAnchor="middle" fill={W}>99+</text>
      <path d="M40 40 L84 28 L66 62 L60 48 Z" fill={SUN} {...s} />
      <Sparkle x={60} y={180} r={10} fill={W} />
    </g>
  ),
};

const BG: Record<string, string> = {
  sun: SUN,
  sky: SKY,
  tomato: "#FF8A73",
  mint: MINT,
  lilac: LILAC,
  peach: "#FFC9A8",
};

export default function Cover({ kind, bg }: { kind: CoverKind; bg: string }) {
  return (
    <svg viewBox="0 0 320 200" role="img" aria-hidden className="cover-svg" style={{ background: BG[bg] }}>
      <g fontFamily="var(--font-body), system-ui, sans-serif">{art[kind]}</g>
    </svg>
  );
}
