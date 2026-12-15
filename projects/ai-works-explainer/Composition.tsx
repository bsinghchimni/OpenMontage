import React from "react";
import {
  AbsoluteFill, CalculateMetadataFunction, Easing, interpolate,
  Sequence, useCurrentFrame,
} from "remotion";

export interface SceneProps {
  title?: string;
  durationInFrames?: number;
  fps?: number;
  visualOnly?: boolean;
  captions?: boolean;
}

const C = {
  paper: "#F4F1E8", ink: "#252A2B", teal: "#397C78",
  amber: "#C58B43", stone: "#DCD8CE", muted: "#777A75",
  white: "#FFFEFA", pale: "#E8E4D9", mint: "#A9C9C1",
  dark2: "#343B3B", dark3: "#596360",
};
const sans = "Inter, Helvetica Neue, Arial, sans-serif";
const mono = "SFMono-Regular, Consolas, monospace";
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const ease = Easing.out(Easing.cubic);
const rise = (f: number, delay = 0, span = 28) =>
  interpolate(f - delay, [0, span], [0, 1], { ...clamp, easing: ease });
const drift = (f: number, a: number, b: number, x: number, y: number) =>
  interpolate(f, [a, b], [x, y], { ...clamp, easing: Easing.inOut(Easing.quad) });

const Eyebrow: React.FC<{children: React.ReactNode; light?: boolean}> = ({children, light}) => (
  <div style={{font: `600 16px ${mono}`, letterSpacing: 3.2, color: light ? C.mint : C.teal}}>{children}</div>
);

const Caption: React.FC<{text: string; light?: boolean}> = ({text, light}) => {
  const f = useCurrentFrame();
  return <div style={{
    position: "absolute", left: 170, right: 170, bottom: 48, minHeight: 76,
    display: "flex", alignItems: "center", justifyContent: "center",
    textAlign: "center", color: light ? "#F4F1E8" : C.ink,
    font: `450 24px/1.35 ${sans}`, letterSpacing: -0.25,
    opacity: rise(f, 8, 18), textShadow: light ? "0 2px 12px #1118" : "none",
  }}>{text}</div>;
};

const SectionTag: React.FC<{n: string; label: string; light?: boolean}> = ({n,label,light}) => (
  <div style={{position:"absolute",top:76,left:120,display:"flex",alignItems:"center",gap:18}}>
    <span style={{font:`600 15px ${mono}`,color:light?C.amber:C.amber}}>{n}</span>
    <span style={{width:34,height:1,background:light?C.mint:C.teal}}/>
    <Eyebrow light={light}>{label}</Eyebrow>
  </div>
);

const GrainGrid: React.FC<{dark?: boolean}> = ({dark}) => (
  <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="none"
    style={{position:"absolute",inset:0,opacity:dark?0.13:0.22,pointerEvents:"none"}}>
    {Array.from({length:13},(_,i)=><line key={"v"+i} x1={i*160} y1="0" x2={i*160} y2="1080" stroke={dark?"#A9C9C1":"#B9B4A8"} strokeWidth="1"/>)}
    {Array.from({length:8},(_,i)=><line key={"h"+i} x1="0" y1={i*154} x2="1920" y2={i*154} stroke={dark?"#A9C9C1":"#B9B4A8"} strokeWidth="1"/>)}
  </svg>
);

// 01 — A typographic question is interrupted by a stream of evidence.
const SceneOne: React.FC = () => {
  const f=useCurrentFrame();
  const titleX=interpolate(f,[12,58],[90,0],{...clamp,easing: Easing.out(Easing.exp)});
  const rule=interpolate(f,[40,90],[0,660],clamp);
  const words=["0101","Aa","∑","▧","101","∿","01","∴","Aa","011"];
  return <AbsoluteFill style={{background:C.paper,color:C.ink,overflow:"hidden"}}>
    <GrainGrid/>
    <div style={{position:"absolute",top:78,left:120}}><Eyebrow>FIELD NOTES ON INTELLIGENCE&nbsp; / &nbsp;01</Eyebrow></div>
    <div style={{position:"absolute",left:120,top:290,transform:`translateX(${titleX}px)`,opacity:rise(f,8,24)}}>
      <div style={{font:`700 112px/.98 ${sans}`,letterSpacing:-7}}>AI doesn't</div>
      <div style={{font:`700 112px/.98 ${sans}`,letterSpacing:-7,color:C.teal}}>know.</div>
      <div style={{font:`700 112px/.98 ${sans}`,letterSpacing:-7}}>It learns.</div>
      <div style={{height:4,width:rule,background:C.amber,marginTop:34}}/>
      <div style={{font:`500 23px ${mono}`,letterSpacing:1.3,color:C.muted,marginTop:25}}>A VISUAL JOURNEY FROM EXAMPLES TO PREDICTIONS</div>
    </div>
    <div style={{position:"absolute",right:125,top:250,width:440,height:560,borderLeft:`1px solid ${C.stone}`,paddingLeft:38}}>
      {words.map((w,i)=>{
        const p=rise(f,18+i*5,26);
        const x=drift(f,0,180,70+(i%3)*24,-15+(i%2)*22);
        return <div key={i} style={{position:"absolute",left:40+(i%2)*130,top:25+i*48,opacity:p,
          transform:`translateX(${x}px)`,font:`600 ${i%3===0?32:24}px ${mono}`,
          color:i%4===0?C.amber:C.teal,letterSpacing:2}}>{w}</div>;
      })}
      <div style={{position:"absolute",bottom:12,left:40,font:`13px ${mono}`,letterSpacing:2,color:C.muted}}>EXAMPLES → PATTERNS</div>
    </div>
    <Caption text="An AI doesn't think its way to an answer. It learns patterns from examples. But how does that actually happen?"/>
  </AbsoluteFill>;
};

// 02 — Four different data forms become a structured field.
const DataStream: React.FC<{kind:number;label:string;delay:number}> = ({kind,label,delay}) => {
  const f=useCurrentFrame(); const p=rise(f,delay,22);
  const travel=interpolate(f,[delay+15,delay+95],[120,-35],clamp);
  return <div style={{position:"absolute",left:120+kind*425,top:265,width:330,height:490,opacity:p}}>
    <div style={{font:`600 16px ${mono}`,letterSpacing:3,color:C.muted}}>{label}</div>
    <div style={{position:"relative",height:300,marginTop:24,overflow:"hidden",borderTop:`1px solid ${C.stone}`,borderBottom:`1px solid ${C.stone}`}}>
      {kind===0 && Array.from({length:8},(_,i)=><div key={i} style={{position:"absolute",left:0,top:24+i*32,width:280-(i%3)*38,height:10,background:i%3===0?C.teal:C.stone,transform:`translateX(${travel*(i%2?1:.4)}px)`,opacity:.9}}/>)}
      {kind===1 && <svg viewBox="0 0 300 300" width="300" height="300">{Array.from({length:6},(_,i)=><g key={i} transform={`translate(${42+(i%3)*78},${48+Math.floor(i/3)*115})`}><rect width="58" height="82" fill={i%2?C.pale:"#D8E1DA"} stroke={C.teal}/><circle cx="29" cy="31" r="15" fill={C.teal} opacity=".55"/><path d="M5 75 L23 49 L38 65 L52 42" fill="none" stroke={C.amber} strokeWidth="3"/></g>)}</svg>}
      {kind===2 && <svg viewBox="0 0 300 300" width="300" height="300"><path d={Array.from({length:90},(_,i)=>`${i===0?"M":"L"} ${i*3.3} ${150+Math.sin(i*.48)*((i%7)*5+12)}`).join(" ")} fill="none" stroke={C.teal} strokeWidth="3"/><path d="M0 150 H300" stroke={C.stone} strokeDasharray="5 8"/></svg>}
      {kind===3 && Array.from({length:5},(_,r)=>Array.from({length:6},(_,c)=><div key={r+"-"+c} style={{position:"absolute",left:12+c*48,top:26+r*48,width:34,height:34,display:"grid",placeItems:"center",background:(r+c)%4===0?C.teal:C.pale,color:(r+c)%4===0?C.white:C.ink,font:`600 13px ${mono}`,transform:`translateY(${travel*(c%2?-.3:.3)}px)`}}>{(r*7+c*3)%10}</div>))}
    </div>
    <div style={{font:`600 22px ${sans}`,color:C.ink,marginTop:22}}>{label}</div>
  </div>;
};
const SceneTwo: React.FC = () => {
  const f=useCurrentFrame();
  const beam=interpolate(f,[80,230],[0,1],clamp);
  return <AbsoluteFill style={{background:C.paper,overflow:"hidden"}}>
    <GrainGrid/>
    <SectionTag n="01" label="THE INPUT"/>
    <div style={{position:"absolute",left:120,top:142,font:`650 58px ${sans}`,letterSpacing:-2,color:C.ink}}>Many forms. One language.</div>
    <DataStream kind={0} label="01 / LANGUAGE" delay={0}/>
    <DataStream kind={1} label="02 / IMAGES" delay={10}/>
    <DataStream kind={2} label="03 / SOUND" delay={20}/>
    <DataStream kind={3} label="04 / NUMBERS" delay={30}/>
    <div style={{position:"absolute",left:120,top:805,width:1680,height:3,background:C.stone}}>
      <div style={{height:3,width:`${beam*100}%`,background:C.teal}}/>
    </div>
    <div style={{position:"absolute",left:120,top:828,font:`14px ${mono}`,letterSpacing:2,color:C.muted}}>RAW EXAMPLES</div>
    <div style={{position:"absolute",right:120,top:828,font:`14px ${mono}`,letterSpacing:2,color:C.teal}}>STRUCTURED INFORMATION&nbsp; →</div>
    <Caption text="It starts with data: words, images, sounds, and numbers. These examples become information a computer can process."/>
  </AbsoluteFill>;
};

// 03 — The one signature visual: a network whose connections change during training.
const SceneThree: React.FC = () => {
  const f=useCurrentFrame();
  const layers=[3,5,6,4]; const xs=[290,690,1090,1490];
  const nodes=layers.map((n,l)=>Array.from({length:n},(_,i)=>({x:xs[l],y:130+i*(390/(n-1||1))})));
  const learn=interpolate(f,[20,260],[0,1],{...clamp,easing:Easing.inOut(Easing.quad)});
  return <AbsoluteFill style={{background:C.ink,color:C.paper,overflow:"hidden"}}>
    <GrainGrid dark/>
    <SectionTag n="02" label="THE LEARNING" light/>
    <div style={{position:"absolute",left:120,top:140,font:`650 58px ${sans}`,letterSpacing:-2}}>A model tunes its parameters.</div>
    <div style={{position:"absolute",left:120,top:225,font:`17px ${mono}`,letterSpacing:1.6,color:"#A8B4AD"}}>TRAINING = REPEATED PREDICTION + ERROR CORRECTION</div>
    <svg viewBox="0 0 1760 650" width="1760" height="650" style={{position:"absolute",left:80,top:285}}>
      {nodes.slice(0,-1).map((layer,l)=>layer.flatMap((a,i)=>nodes[l+1].map((b,j)=>{
        const strength=((l*17+i*11+j*7)%19)/19;
        const active=learn>strength*.78;
        const pulse=interpolate((f+l*13+i*7+j*3)%60,[0,30,60],[.25,1,.25],{...clamp});
        return <g key={l+"-"+i+"-"+j}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={active?C.teal:"#65716D"} strokeWidth={active?1.8+strength*1.5:1} opacity={active?.3+.65*pulse:.24}/>{active&&<circle cx={a.x+(b.x-a.x)*((f*1.7+j*19)%100)/100} cy={a.y+(b.y-a.y)*((f*1.7+j*19)%100)/100} r="3.5" fill={C.amber} opacity=".9"/>}</g>;
      })))}
      {nodes.flat().map((n,i)=><g key={i}><circle cx={n.x} cy={n.y} r="15" fill={i%5===0?C.amber:C.mint} opacity=".95"/><circle cx={n.x} cy={n.y} r="24" fill="none" stroke={C.mint} opacity={.14+.18*Math.sin((f+i*9)/13)}/></g>)}
    </svg>
    <div style={{position:"absolute",left:240,top:870,width:1440,display:"flex",justifyContent:"space-between",font:`14px ${mono}`,letterSpacing:2,color:"#A8B4AD"}}>
      <span>INPUT EXAMPLES</span><span>HIDDEN LAYERS</span><span>OUTPUT</span>
    </div>
    <div style={{position:"absolute",right:135,top:228,textAlign:"right",font:`14px ${mono}`,color:C.amber,letterSpacing:2}}>PARAMETERS<br/><span style={{fontSize:32}}>θ</span></div>
    <Caption light text="During training, a neural network adjusts millions of internal parameters. Step by step, it learns patterns that help it process new information."/>
  </AbsoluteFill>;
};

// 04 — Inference is shown as a ranked next-token prediction, not a magic box.
const SceneFour: React.FC = () => {
  const f=useCurrentFrame();
  const pulse=interpolate(f,[0,35,70],[.4,1,.4],{...clamp,easing:Easing.inOut(Easing.sin)});
  const bars=[{t:"the",v:82},{t:"a",v:54},{t:"one",v:31},{t:"some",v:17}];
  return <AbsoluteFill style={{background:C.paper,overflow:"hidden"}}>
    <GrainGrid/>
    <SectionTag n="03" label="THE PREDICTION"/>
    <div style={{position:"absolute",left:120,top:142,font:`650 58px ${sans}`,letterSpacing:-2,color:C.ink}}>A prompt becomes a prediction.</div>
    <div style={{position:"absolute",left:140,top:310,width:520,height:310,background:C.white,border:`1px solid ${C.stone}`,padding:34}}>
      <Eyebrow>YOUR PROMPT</Eyebrow>
      <div style={{font:`500 34px/1.3 ${sans}`,color:C.ink,marginTop:35}}>“The planet moves around the…”</div>
      <div style={{marginTop:35,font:`14px ${mono}`,color:C.muted}}>NEW INPUT · NOT A TRAINING UPDATE</div>
    </div>
    <div style={{position:"absolute",left:755,top:405,width:250,height:110,background:C.ink,display:"grid",placeItems:"center",boxShadow:"0 18px 40px #252A2B20"}}>
      <div style={{font:`600 22px ${sans}`,color:C.paper}}>TRAINED MODEL</div>
      <div style={{font:`13px ${mono}`,color:C.mint,letterSpacing:2,marginTop:-20}}>LEARNED PARAMETERS</div>
    </div>
    <svg style={{position:"absolute",left:660,top:440}} width="115" height="60"><path d="M0 30 H108 M92 13 L110 30 L92 47" stroke={C.teal} strokeWidth="3" fill="none"/></svg>
    <svg style={{position:"absolute",left:1000,top:440}} width="110" height="60"><path d="M0 30 H103 M86 13 L105 30 L86 47" stroke={C.teal} strokeWidth="3" fill="none"/></svg>
    <div style={{position:"absolute",left:1160,top:285,width:610}}>
      <Eyebrow>LIKELY NEXT TOKEN</Eyebrow>
      {bars.map((b,i)=>{
        const w=interpolate(f,[12+i*12,75+i*12],[0,b.v*4.5],{...clamp,easing:Easing.out(Easing.cubic)});
        return <div key={b.t} style={{display:"flex",alignItems:"center",gap:22,marginTop:30}}>
          <div style={{width:92,font:`600 23px ${mono}`,color:i===0?C.teal:C.ink}}>{b.t}</div>
          <div style={{width:360,height:16,background:C.pale}}><div style={{height:16,width:w,background:i===0?C.teal:C.stone}}/></div>
          <div style={{font:`14px ${mono}`,color:C.muted}}>{b.v}%</div>
        </div>;
      })}
      <div style={{font:`13px ${mono}`,color:C.muted,marginTop:36,letterSpacing:1}}>ILLUSTRATIVE SCORES · SIMPLIFIED VIEW</div>
    </div>
    <div style={{position:"absolute",left:755,top:590,font:`600 16px ${mono}`,letterSpacing:3,color:C.amber,opacity:pulse}}>INFERENCE</div>
    <Caption text="When you give it a prompt, the trained model uses those learned patterns to generate an output. This is called inference."/>
  </AbsoluteFill>;
};

// 05 — Three different visual metaphors, not three repeated icon cards.
const SceneFive: React.FC = () => {
  const f=useCurrentFrame();
  const p1=rise(f,0,24),p2=rise(f,18,24),p3=rise(f,36,24);
  return <AbsoluteFill style={{background:C.paper,overflow:"hidden"}}>
    <SectionTag n="04" label="IN THE WORLD"/>
    <div style={{position:"absolute",left:120,top:142,font:`650 58px ${sans}`,letterSpacing:-2,color:C.ink}}>Patterns, put to work.</div>
    <div style={{position:"absolute",left:120,top:270,width:500,height:480,opacity:p1}}>
      <div style={{font:`14px ${mono}`,letterSpacing:2,color:C.teal}}>01 / MEDICAL RESEARCH</div>
      <svg viewBox="0 0 500 350" width="500" height="350" style={{marginTop:25}}>
        <rect x="24" y="20" width="452" height="300" fill="#E7E4DA" stroke={C.stone}/>
        <circle cx="245" cy="165" r="110" fill="none" stroke={C.teal} strokeWidth="2"/>
        <circle cx="245" cy="165" r="78" fill="#F4F1E8" stroke={C.teal} strokeWidth="2"/>
        <ellipse cx="245" cy="165" rx="42" ry="78" fill="#A9C9C1" opacity=".7"/>
        <path d="M135 165 H355 M245 55 V275" stroke={C.amber} strokeWidth="2" strokeDasharray="6 7"/>
        <path d="M55 286 H445" stroke={C.stone} strokeWidth="2"/>
      </svg>
      <div style={{font:`500 23px ${sans}`,color:C.ink}}>Finding patterns in complex data</div>
      <div style={{font:`14px ${mono}`,color:C.muted,marginTop:10}}>ANALYSIS · DISCOVERY · SUPPORT</div>
    </div>
    <div style={{position:"absolute",left:710,top:270,width:500,height:480,opacity:p2}}>
      <div style={{font:`14px ${mono}`,letterSpacing:2,color:C.teal}}>02 / EDUCATION</div>
      <svg viewBox="0 0 500 350" width="500" height="350" style={{marginTop:25}}>
        <rect x="24" y="20" width="452" height="300" fill="#E7E4DA" stroke={C.stone}/>
        <path d="M95 95 Q245 25 405 95 V255 Q245 185 95 255 Z" fill={C.white} stroke={C.teal} strokeWidth="3"/>
        <path d="M250 82 V238 M125 115 Q190 82 225 115 M275 115 Q340 82 375 115 M125 155 Q190 122 225 155 M275 155 Q340 122 375 155" fill="none" stroke={C.teal} strokeWidth="3"/>
        <circle cx="250" cy="48" r="15" fill={C.amber}/>
      </svg>
      <div style={{font:`500 23px ${sans}`,color:C.ink}}>Adapting explanations to learners</div>
      <div style={{font:`14px ${mono}`,color:C.muted,marginTop:10}}>PRACTICE · FEEDBACK · GUIDANCE</div>
    </div>
    <div style={{position:"absolute",left:1300,top:270,width:500,height:480,opacity:p3}}>
      <div style={{font:`14px ${mono}`,letterSpacing:2,color:C.teal}}>03 / ROBOTICS</div>
      <svg viewBox="0 0 500 350" width="500" height="350" style={{marginTop:25}}>
        <rect x="24" y="20" width="452" height="300" fill="#E7E4DA" stroke={C.stone}/>
        <path d="M95 275 H405" stroke={C.ink} strokeWidth="8"/>
        <path d="M165 275 L165 205 L255 150 L330 205 L370 130" stroke={C.teal} strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="165" cy="205" r="17" fill={C.amber}/><circle cx="255" cy="150" r="17" fill={C.amber}/><circle cx="330" cy="205" r="17" fill={C.amber}/>
        <path d="M370 130 L390 110 M370 130 L397 145" stroke={C.ink} strokeWidth="9" strokeLinecap="round"/>
        <path d="M370 75 L370 48 M340 82 L321 62 M400 82 L419 62" stroke={C.amber} strokeWidth="3"/>
      </svg>
      <div style={{font:`500 23px ${sans}`,color:C.ink}}>Perception and physical control</div>
      <div style={{font:`14px ${mono}`,color:C.muted,marginTop:10}}>SENSING · PLANNING · ACTION</div>
    </div>
    <Caption text="That process powers tools for medical research, educational assistants, robotics, translation, and much more."/>
  </AbsoluteFill>;
};

// 06 — A visual qualification: plausible output is not verified truth.
const SceneSix: React.FC = () => {
  const f=useCurrentFrame();
  const settle=rise(f,25,45);
  const pulse=interpolate(f,[35,70,105],[.35,1,.35],{...clamp,easing:Easing.inOut(Easing.sin)});
  return <AbsoluteFill style={{background:C.ink,color:C.paper,overflow:"hidden"}}>
    <GrainGrid dark/>
    <div style={{position:"absolute",left:120,top:82}}><Eyebrow light>05 / THE LIMIT</Eyebrow></div>
    <div style={{position:"absolute",left:160,top:270,width:1600}}>
      <div style={{font:`700 82px/1.08 ${sans}`,letterSpacing:-4,opacity:settle}}>A convincing answer</div>
      <div style={{font:`700 82px/1.08 ${sans}`,letterSpacing:-4,color:C.mint,opacity:settle}}>is still a prediction.</div>
      <div style={{width:interpolate(f,[50,110],[0,520],clamp),height:4,background:C.amber,marginTop:38}}/>
      <div style={{font:`600 39px/1.25 ${sans}`,color:C.amber,marginTop:40,opacity:rise(f,70,35)}}>Not a guarantee of truth.</div>
    </div>
    <div style={{position:"absolute",right:165,top:210,width:210,height:210,borderRadius:120,border:`1px solid ${C.dark3}`,display:"grid",placeItems:"center",opacity:settle}}>
      <svg viewBox="0 0 200 200" width="190" height="190"><circle cx="100" cy="100" r="74" fill="none" stroke="#596360" strokeWidth="2" strokeDasharray="4 8"/><path d="M100 26 A74 74 0 0 1 172 116" fill="none" stroke={C.amber} strokeWidth="5" opacity={pulse}/><text x="100" y="115" textAnchor="middle" fontSize="62" fill={C.paper} fontFamily="Arial">?</text></svg>
    </div>
    <div style={{position:"absolute",left:160,top:760,font:`15px ${mono}`,letterSpacing:2,color:C.mint,opacity:settle}}>USEFUL ≠ INFALLIBLE&nbsp;&nbsp; / &nbsp;&nbsp;VERIFY IMPORTANT CLAIMS</div>
    <Caption light text="But a prediction isn't always correct. AI is powerful pattern recognition—not a guarantee of truth."/>
  </AbsoluteFill>;
};

export const Scene: React.FC<SceneProps> = () => (
  <AbsoluteFill style={{background:C.ink,fontFamily:sans,overflow:"hidden"}}><AbsoluteFill style={{transform:"scale(1.018)",transformOrigin:"center center"}}>
    <Sequence from={0} durationInFrames={240}><SceneOne/></Sequence>
    <Sequence from={240} durationInFrames={300}><SceneTwo/></Sequence>
    <Sequence from={540} durationInFrames={360}><SceneThree/></Sequence>
    <Sequence from={900} durationInFrames={360}><SceneFour/></Sequence>
    <Sequence from={1260} durationInFrames={330}><SceneFive/></Sequence>
    <Sequence from={1590} durationInFrames={210}><SceneSix/></Sequence>
  </AbsoluteFill>
  <AbsoluteFill style={{pointerEvents:"none",overflow:"hidden"}}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="none">
      <defs>
        <radialGradient id="cinemaVignette"><stop offset="48%" stopColor="#000" stopOpacity="0"/><stop offset="100%" stopColor="#080D0D" stopOpacity=".34"/></radialGradient>
        <linearGradient id="cinemaSweep" x1="0" x2="1"><stop stopColor="#fff" stopOpacity="0"/><stop offset=".5" stopColor="#fff" stopOpacity=".07"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
      </defs>
      <rect width="1920" height="1080" fill="url(#cinemaVignette)"/>
      {Array.from({length:260},(_,i)=><circle key={i} cx={(i*7919)%1920} cy={(i*3571)%1080} r={.45+(i%4)*.28} fill="#fff" opacity={.035+(i%5)*.009}/>)}
      {Array.from({length:9},(_,i)=><path key={i} d={`M0 ${i*135+((useCurrentFrame()*0.35)%135)} H1920`} stroke="#fff" strokeWidth="1" opacity=".025"/>)}
      <rect x={-900+((useCurrentFrame()*5)%3300)} y="0" width="420" height="1080" fill="url(#cinemaSweep)" opacity=".22" transform="skewX(-12)"/>
    </svg>
  </AbsoluteFill>
  </AbsoluteFill>
);

export const calculateMetadata: CalculateMetadataFunction<SceneProps> = async () => ({
  durationInFrames: 1800, fps: 30, width: 1920, height: 1080,
});
