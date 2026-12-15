#!/usr/bin/env python3
"""Deterministic media and storyboard checks for Inside the Machine."""
import json, shutil, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
VIDEO = Path(sys.argv[1]) if len(sys.argv)>1 else ROOT/"renders/inside-the-machine-v3-with-audio.mp4"
STORYBOARD = ROOT/"artifacts/shot_storyboard_v3.json"
REPORT = ROOT/"renders/quality-gate-report.json"
def main():
    checks=[]; status="PASS"
    def record(name, ok, detail):
        nonlocal status
        checks.append({"name":name,"status":"PASS" if ok else "FAIL","detail":detail})
        if not ok: status="FAIL"
    if not shutil.which("ffprobe"): record("ffprobe available",False,"ffprobe missing")
    elif not VIDEO.exists() or VIDEO.stat().st_size==0: record("video exists",False,str(VIDEO))
    else:
        p=subprocess.run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(VIDEO)],capture_output=True,text=True)
        try:
            d=json.loads(p.stdout); streams=d.get("streams",[]); fmt=d.get("format",{})
            v=next((s for s in streams if s.get("codec_type")=="video"),{})
            a=next((s for s in streams if s.get("codec_type")=="audio"),None)
            dur=float(fmt.get("duration",0))
            record("ffprobe parse",p.returncode==0,p.stderr or "metadata parsed")
            record("video stream",bool(v),str({k:v.get(k) for k in ("codec_name","width","height","r_frame_rate")}))
            record("1920x1080",v.get("width")==1920 and v.get("height")==1080,f'{v.get("width")}x{v.get("height")}')
            record("30 fps",v.get("r_frame_rate")=="30/1",str(v.get("r_frame_rate")))
            record("60 seconds ±0.25",abs(dur-60)<=.25,f"{dur:.3f}s")
            record("audio stream",bool(a),str({k:a.get(k) for k in ("codec_name","sample_rate","channels")} if a else "missing"))
        except Exception as e: record("ffprobe parse",False,str(e))
    asset_dir=ROOT/"visual-assets"
    required_assets=["datacenter.jpg","wafer.jpg","robot.jpg","brain.jpg"]
    try:
        credits=json.loads((asset_dir/"credits.json").read_text(encoding="utf-8"))
        credited={item.get("file"):item for item in credits}
        for name in required_assets:
            path=asset_dir/name
            ok=path.exists() and path.stat().st_size>12000 and name in credited
            record(f"licensed visual asset: {name}",ok,f"{path.stat().st_size if path.exists() else 0} bytes; attribution {'present' if name in credited else 'missing'}")
        record("asset provenance manifest",len(credits)>=len(required_assets),f"{len(credits)} attributed assets")
    except Exception as e:
        record("asset provenance manifest",False,str(e))
    try:
        sb=json.loads(STORYBOARD.read_text(encoding="utf-8")); shots=sb.get("shots",[])
        record("storyboard shot count",len(shots)>=6,f"{len(shots)} shots")
        spans=[]
        for shot in shots:
            t=shot.get("time","").split("–")
            if len(t)!=2: continue
            def sec(x):
                m,s=x.strip().split(":"); return int(m)*60+float(s)
            spans.append((sec(t[0]),sec(t[1])))
        ordered=bool(spans) and all(a<b for a,b in spans) and all(spans[i][1]<=spans[i+1][0]+.05 for i in range(len(spans)-1))
        record("storyboard timing",ordered,f"{len(spans)} timed shots")
        if spans: record("storyboard coverage",spans[0][0]<=.1 and spans[-1][1]>=59.5,f"{spans[0][0]:.1f}s–{spans[-1][1]:.1f}s")
    except Exception as e: record("storyboard parse",False,str(e))
    report={"status":status,"video":str(VIDEO),"checks":checks,"visual_review":"NOT_PERFORMED — inspect contact sheet and full playback before approval"}
    REPORT.parent.mkdir(parents=True,exist_ok=True); REPORT.write_text(json.dumps(report,indent=2)+"\n",encoding="utf-8")
    print(json.dumps(report,indent=2)); return 1 if status=="FAIL" else 0
if __name__=="__main__": sys.exit(main())
