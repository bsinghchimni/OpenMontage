#!/usr/bin/env python3
"""Generate aligned English narration and a restrained original ambient score."""
import asyncio, math, os, struct, subprocess, wave
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "renders"
OUT.mkdir(parents=True, exist_ok=True)
VOICE = os.getenv("NARRATION_VOICE", "en-US-AriaNeural")
LINES = [
    (0.45, "An AI doesn't think its way to an answer. It learns patterns from examples. But how does that actually happen?"),
    (8.35, "It starts with data: words, images, sounds, and numbers. These examples become information a computer can process."),
    (18.35, "During training, a neural network adjusts millions of internal parameters. Step by step, it learns patterns that help it process new information."),
    (30.35, "When you give it a prompt, the trained model uses those learned patterns to generate an output. This is called inference."),
    (42.35, "That process powers tools for medical research, educational assistants, robotics, translation, and much more."),
    (53.15, "But a prediction isn't always correct. AI is powerful pattern recognition—not a guarantee of truth."),
]
async def make_voice():
    for i, (_, text) in enumerate(LINES, 1):
        target = OUT / f"narration-{i}.mp3"
        await edge_tts.Communicate(text, VOICE, rate="-4%", volume="+0%").save(str(target))

def make_score():
    # Original, low-level tonal bed: warm sustained notes with slow movement.
    path = OUT / "ambient-score.wav"
    rate, duration = 48000, 60
    freqs = (55.0, 82.41, 110.0, 164.81, 220.0)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(rate)
        chunk = 4800
        for start in range(0, rate*duration, chunk):
            frames=[]
            for n in range(start, min(start+chunk, rate*duration)):
                t=n/rate
                fade=min(1.0,t/2.5,(duration-t)/3.5)
                swell=0.72+0.18*math.sin(2*math.pi*t/19)
                sample=0.0
                for k,f in enumerate(freqs):
                    phase=2*math.pi*f*t + 0.12*math.sin(2*math.pi*t/(11+k*2))
                    sample += math.sin(phase)*(0.12/(k+1))
                sample *= fade*swell*0.10
                v=max(-1,min(1,sample))
                q=int(v*32767)
                frames.append(struct.pack("<hh",q,q))
            w.writeframesraw(b"".join(frames))
    return path

async def main():
    await make_voice()
    score=make_score()
    video=OUT/"inside-the-machine-v3-picture.mp4"
    final=OUT/"inside-the-machine-v3-with-audio.mp4"
    inputs=["-i",str(video)]
    for i in range(1,7): inputs += ["-i",str(OUT/f"narration-{i}.mp3")]
    inputs += ["-i",str(score)]
    filters=[]
    for i,(delay,_) in enumerate(LINES,1):
        ms=round(delay*1000)
        filters.append(f"[{i}:a]adelay={ms}|{ms},volume=1.0[v{i}]")
    filters.append("[7:a]volume=0.16,afade=t=out:st=56:d=4[music]")
    labels="".join(f"[v{i}]" for i in range(1,7))
    filters.append(labels+"[music]amix=inputs=7:duration=longest:normalize=0,alimiter=limit=0.92,afade=t=out:st=58:d=2[aout]")
    cmd=["ffmpeg","-y",*inputs,"-filter_complex",";".join(filters),"-map","0:v:0","-map","[aout]","-c:v","copy","-c:a","aac","-b:a","192k","-t","60","-movflags","+faststart",str(final)]
    subprocess.run(cmd,check=True)
    probe=subprocess.check_output(["ffprobe","-v","error","-show_entries","stream=codec_type,codec_name,sample_rate,channels","-show_entries","format=duration","-of","json",str(final)],text=True)
    (OUT/"v3-audio-report.json").write_text(probe+"\\n")
    print(probe)
if __name__=="__main__": asyncio.run(main())
