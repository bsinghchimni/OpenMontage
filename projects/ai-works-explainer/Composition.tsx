import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";

export interface SceneProps {
  title?: string;
  durationInFrames?: number;
  fps?: number;
  visualOnly?: boolean;
  captions?: boolean;
}

const C = {
  paper: "#F4F1E8",
  ink: "#252A2B",
  teal: "#397C78",
  amber: "#C58B43",
  stone: "#DCD8CE",
  muted: "#777A75",
  white: "#FFFEFA",
};

const font = "Inter, Helvetica Neue, Arial, sans-serif";
const mono = "SFMono-Regular, Consolas, monospace";

const fade = (f: number, length = 18) =>
  interpolate(f, [0, length], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const Caption: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  return (
    <div style={{
      position: "absolute", left: 150, right: 150, bottom: 64,
      textAlign: "center", color: C.ink, fontFamily: font,
      fontSize: 27, lineHeight: 1.35, fontWeight: 450,
      opacity: fade(f, 14), letterSpacing: "-0.3px",
    }}>
      {text}
    </div>
  );
};

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{
    fontFamily: mono, color: C.teal, fontSize: 17,
    letterSpacing: 3, fontWeight: 600,
  }}>{children}</div>
);

const SceneOne: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 45], [28, 0], {
    extrapolateRight: "clamp", easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ backgroundColor: C.paper, justifyContent: "center", alignItems: "center" }}>
      <div style={{ transform: `translateY(${y}px)`, opacity: fade(f, 30), textAlign: "center" }}>
        <Eyebrow>INSIDE THE MACHINE</Eyebrow>
        <div style={{ fontFamily: font, color: C.ink, fontSize: 92, fontWeight: 650, letterSpacing: -5, marginTop: 28 }}>
          How does AI work?
        </div>
        <div style={{ fontFamily: font, color: C.muted, fontSize: 28, marginTop: 22 }}>
          A visual guide to learning, patterns and prediction
        </div>
        <div style={{ width: 100, height: 4, background: C.amber, margin: "42px auto 0" }} />
      </div>
      <Caption text="An AI doesn't think its way to an answer. It learns patterns from examples. But how does that actually happen?" />
    </AbsoluteFill>
  );
};

const DataItem: React.FC<{ label: string; mark: string; x: number; y: number; delay: number }> =
({ label, mark, x, y, delay }) => {
  const f = useCurrentFrame();
  const p = fade(f - delay, 22);
  const rise = interpolate(f - delay, [0, 25], [35, 0], { extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute", left: `${x}%`, top: `${y}%`,
      transform: `translate(-50%, ${rise}px)`, opacity: p,
      width: 230, height: 170, border: `1px solid ${C.stone}`,
      background: C.white, display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 18,
    }}>
      <div style={{ color: C.teal, fontFamily: mono, fontSize: 43 }}>{mark}</div>
      <div style={{ color: C.ink, fontFamily: mono, fontSize: 17, letterSpacing: 2 }}>{label}</div>
    </div>
  );
};

const SceneTwo: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <div style={{ position: "absolute", top: 90, left: 130 }}>
      <Eyebrow>01 / THE INPUT</Eyebrow>
      <div style={{ font: `600 58px ${font}`, color: C.ink, marginTop: 18 }}>It starts with data.</div>
    </div>
    <DataItem label="WORDS" mark="Aa" x={22} y={51} delay={0} />
    <DataItem label="IMAGES" mark="▧" x={43} y={51} delay={8} />
    <DataItem label="SOUND" mark="∿" x={64} y={51} delay={16} />
    <DataItem label="NUMBERS" mark="01" x={85} y={51} delay={24} />
    <div style={{ position: "absolute", left: "50%", top: "78%", transform: "translateX(-50%)", font: `18px ${mono}`, color: C.muted, letterSpacing: 2 }}>
      EXAMPLES BECOME INFORMATION A COMPUTER CAN PROCESS
    </div>
    <Caption text="It starts with data: words, images, sounds, and numbers. These examples become information a computer can process." />
  </AbsoluteFill>
);

const Network: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const f = useCurrentFrame();
  const cols = compact ? [0, 1, 2] : [0, 1, 2, 3];
  const nodes = cols.map((col, i) =>
    Array.from({ length: compact ? 3 : (i === 1 || i === 2 ? 5 : 3) }, (_, j) => ({
      x: 180 + i * (compact ? 150 : 210),
      y: compact ? 100 + j * 80 : 80 + j * (i === 1 || i === 2 ? 95 : 150),
    }))
  );
  const all = nodes.flat();
  const progress = interpolate(f, [0, 180], [0.12, 1], { extrapolateRight: "clamp" });
  return (
    <svg viewBox={compact ? "0 0 600 400" : "0 0 1000 620"} width={compact ? 600 : 1000} height={compact ? 400 : 620}>
      {nodes.slice(0, -1).map((layer, i) =>
        layer.map((a, j) =>
          nodes[i + 1].map((b, k) => {
            const index = i * 40 + j * 5 + k;
            const active = ((index * 17) % 31) / 31 < progress;
            return <line key={`${i}-${j}-${k}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke={active ? C.teal : C.stone} strokeWidth={active ? 2.4 : 1.1}
              opacity={active ? 0.85 : 0.55} />;
          })
        )
      )}
      {all.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={compact ? 8 : 10}
          fill={i % 4 === 0 ? C.amber : C.teal}
          opacity={0.55 + 0.45 * fade(f - (i % 12) * 3, 20)} />
      ))}
    </svg>
  );
};

const SceneThree: React.FC = () => (
  <AbsoluteFill style={{ background: C.ink, color: C.paper }}>
    <div style={{ position: "absolute", top: 76, left: 130 }}>
      <div style={{ font: `17px ${mono}`, letterSpacing: 3, color: "#8EB9B2" }}>02 / THE LEARNING</div>
      <div style={{ font: `600 58px ${font}`, marginTop: 18 }}>A network adjusts.</div>
    </div>
    <div style={{ position: "absolute", left: 460, top: 245 }}>
      <Network />
    </div>
    <div style={{ position: "absolute", bottom: 180, left: 220, right: 220, display: "flex", justifyContent: "space-between", font: `16px ${mono}`, color: "#A8B4AD", letterSpacing: 2 }}>
      <span>INPUT</span><span>HIDDEN LAYERS</span><span>OUTPUT</span>
    </div>
    <div style={{ position: "absolute", top: 185, right: 150, color: C.amber, font: `18px ${mono}`, letterSpacing: 2 }}>PARAMETERS ↗</div>
    <Caption text="During training, a neural network adjusts millions of internal parameters. Step by step, it learns patterns that help it process new information." />
  </AbsoluteFill>
);

const ProcessCard: React.FC<{ x: number; title: string; sub: string; accent?: boolean }> =
({ x, title, sub, accent }) => (
  <div style={{
    position: "absolute", left: `${x}%`, top: "43%", transform: "translate(-50%, -50%)",
    width: 340, height: 190, background: accent ? C.ink : C.white,
    border: `1px solid ${accent ? C.ink : C.stone}`,
    display: "flex", flexDirection: "column", justifyContent: "center",
    alignItems: "center", gap: 18,
  }}>
    <div style={{ font: `600 25px ${font}`, color: accent ? C.paper : C.ink }}>{title}</div>
    <div style={{ font: `15px ${mono}`, color: accent ? "#8EB9B2" : C.muted, letterSpacing: 1 }}>{sub}</div>
  </div>
);

const SceneFour: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [20, 240], [0, 100], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <div style={{ position: "absolute", top: 86, left: 130 }}>
        <Eyebrow>03 / THE PREDICTION</Eyebrow>
        <div style={{ font: `600 58px ${font}`, color: C.ink, marginTop: 18 }}>From prompt to output.</div>
      </div>
      <div style={{ position: "absolute", top: "43%", left: "20%", width: `${line * 0.6}%`, height: 3, background: C.teal }} />
      <ProcessCard x={20} title="YOUR PROMPT" sub="NEW INPUT" />
      <ProcessCard x={50} title="TRAINED MODEL" sub="LEARNED PATTERNS" accent />
      <ProcessCard x={80} title="GENERATED OUTPUT" sub="A PREDICTION" />
      <div style={{ position: "absolute", top: "66%", left: "50%", transform: "translateX(-50%)", color: C.amber, font: `600 19px ${mono}`, letterSpacing: 4, opacity: fade(f, 30) }}>
        INFERENCE
      </div>
      <Caption text="When you give it a prompt, the trained model uses those learned patterns to generate an output. This is called inference." />
    </AbsoluteFill>
  );
};

const ApplicationPanel: React.FC<{ x: number; label: string; symbol: string; delay: number; detail: string }> =
({ x, label, symbol, delay, detail }) => {
  const f = useCurrentFrame();
  const p = fade(f - delay, 24);
  const y = interpolate(f - delay, [0, 24], [30, 0], { extrapolateRight: "clamp" });
  return (
    <div style={{
      position: "absolute", left: `${x}%`, top: "48%",
      transform: `translate(-50%, calc(-50% + ${y}px))`, opacity: p,
      width: 420, height: 350, background: C.white,
      border: `1px solid ${C.stone}`, display: "flex",
      flexDirection: "column", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{ fontSize: 74, color: C.teal }}>{symbol}</div>
      <div style={{ font: `600 25px ${font}`, color: C.ink, marginTop: 30 }}>{label}</div>
      <div style={{ font: `16px ${mono}`, color: C.muted, marginTop: 14 }}>{detail}</div>
    </div>
  );
};

const SceneFive: React.FC = () => (
  <AbsoluteFill style={{ background: C.paper }}>
    <div style={{ position: "absolute", top: 82, left: 130 }}>
      <Eyebrow>04 / IN THE WORLD</Eyebrow>
      <div style={{ font: `600 58px ${font}`, color: C.ink, marginTop: 18 }}>Patterns, put to work.</div>
    </div>
    <ApplicationPanel x={22} label="MEDICAL RESEARCH" symbol="＋" detail="SUPPORTING DISCOVERY" delay={0} />
    <ApplicationPanel x={50} label="EDUCATION" symbol="▤" detail="PERSONALIZED LEARNING" delay={12} />
    <ApplicationPanel x={78} label="ROBOTICS" symbol="⌁" detail="PERCEPTION & CONTROL" delay={24} />
    <Caption text="That process powers tools for medical research, educational assistants, robotics, translation, and much more." />
  </AbsoluteFill>
);

const SceneSix: React.FC = () => {
  const f = useCurrentFrame();
  const p = fade(f, 36);
  return (
    <AbsoluteFill style={{ background: C.paper, justifyContent: "center", alignItems: "center" }}>
      <div style={{ position: "absolute", top: 85, left: 130 }}>
        <Eyebrow>05 / THE LIMIT</Eyebrow>
      </div>
      <div style={{ opacity: p, textAlign: "center", maxWidth: 1350 }}>
        <div style={{ font: `600 68px ${font}`, color: C.ink, lineHeight: 1.2, letterSpacing: -2 }}>
          AI is powerful<br />pattern recognition.
        </div>
        <div style={{ font: `600 47px ${font}`, color: C.amber, marginTop: 34 }}>
          Not a guarantee of truth.
        </div>
        <div style={{ width: 90, height: 4, background: C.teal, margin: "45px auto 0" }} />
      </div>
      <Caption text="But a prediction isn't always correct. AI is powerful pattern recognition—not a guarantee of truth." />
    </AbsoluteFill>
  );
};

export const Scene: React.FC<SceneProps> = () => (
  <AbsoluteFill style={{ background: C.paper, fontFamily: font }}>
    <Sequence from={0} durationInFrames={240}><SceneOne /></Sequence>
    <Sequence from={240} durationInFrames={300}><SceneTwo /></Sequence>
    <Sequence from={540} durationInFrames={360}><SceneThree /></Sequence>
    <Sequence from={900} durationInFrames={360}><SceneFour /></Sequence>
    <Sequence from={1260} durationInFrames={330}><SceneFive /></Sequence>
    <Sequence from={1590} durationInFrames={210}><SceneSix /></Sequence>
  </AbsoluteFill>
);

export const calculateMetadata: CalculateMetadataFunction<SceneProps> = async () => ({
  durationInFrames: 1800,
  fps: 30,
  width: 1920,
  height: 1080,
});
