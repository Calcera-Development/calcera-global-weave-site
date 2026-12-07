#!/usr/bin/env python3
"""Calcera reel toolkit. Renders a time-driven HTML page (window.render(t), window.REEL) to video and checks it.

  reel.py render  index.html out.mp4 [--query "?hook=2"] [--start S --end E] [--crf 16] [--preset veryfast]
  reel.py check   index.html [--query ...] [--step 0.2]      safe zone, frame-0 hook, min text size, empty frames
  reel.py sheet   index.html sheet.jpg [--times 0,1.5,...] [--n 12] [--guides]   contact sheet to look at
  reel.py stills  index.html outdir --times 0,2.4,...          full-size PNG frames
  reel.py cover   index.html cover.jpg --t 0.6 [--top 200]     1080x1350 grid cover (4:5 crop of the 9:16 frame from y=top)
  reel.py beats   track.mp3 [--from 0 --to 60]                 tempo, beat times, strongest downbeats (needs librosa)
  reel.py mix     video.mp4 track.mp3 out.mp4 --offset 15.08 [--fade 1.0] [--lufs -14]

Frame = pure function of t. Renders at 1080x1920 (or REEL.w/h), REEL.fps (default 30).
"""
import argparse, asyncio, json, math, os, subprocess, sys, tempfile

CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
SAFE = dict(left=120, right=888, top=288, bottom=1248, narrow_below=840, narrow_right=780)


async def open_page(p, html, query=""):
    kw = {"executable_path": CHROME} if os.path.exists(CHROME) else {}
    b = await p.chromium.launch(args=["--force-color-profile=srgb", "--disable-lcd-text", "--font-render-hinting=none"], **kw)
    pg = await b.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=1)
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    await pg.goto("file://" + os.path.abspath(html) + (query or ""))
    await pg.wait_for_function("window.render && window.REEL", timeout=15000)
    await pg.evaluate("document.fonts.ready")
    await pg.evaluate("Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r})))")
    meta = await pg.evaluate("window.REEL")
    w, h = meta.get("w", 1080), meta.get("h", 1920)
    if (w, h) != (1080, 1920):
        await pg.set_viewport_size({"width": w, "height": h})
    return b, pg, meta, errors


async def seek(pg, t):
    await pg.evaluate(f"window.render({t:.6f})")


async def cmd_render(a):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, meta, errors = await open_page(p, a.html, a.query)
        fps = meta.get("fps", 30)
        start, end = a.start, (a.end if a.end is not None else meta["duration"])
        n = round((end - start) * fps)
        tmp = a.out + ".part.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", str(fps), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", a.preset, "-crf", str(a.crf), "-pix_fmt", "yuv420p",
                               "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
                               "-movflags", "+faststart", tmp], stdin=subprocess.PIPE)
        for i in range(n):
            await seek(pg, start + i / fps)
            ff.stdin.write(await pg.screenshot(type="jpeg", quality=95))
            if i % (fps * 5) == 0:
                print(f"  frame {i}/{n}", file=sys.stderr)
        ff.stdin.close()
        rc = ff.wait()
        await b.close()
        if errors:
            print("PAGE ERRORS:", *errors, sep="\n  ")
        if rc != 0:
            sys.exit("ffmpeg failed")
        os.replace(tmp, a.out)
        print(f"rendered {a.out}: {n} frames, {end - start:.2f}s at {fps} fps")


def violations(items, t):
    out = []
    for it in items:
        if it["deco"]:
            continue
        right = SAFE["narrow_right"] if it["b"] > SAFE["narrow_below"] else SAFE["right"]
        bad = []
        if it["x"] < SAFE["left"] - 1: bad.append(f"left {it['x']:.0f}<{SAFE['left']}")
        if it["r"] > right + 1: bad.append(f"right {it['r']:.0f}>{right}")
        if it["y"] < SAFE["top"] - 1: bad.append(f"top {it['y']:.0f}<{SAFE['top']}")
        if it["b"] > SAFE["bottom"] + 1: bad.append(f"bottom {it['b']:.0f}>{SAFE['bottom']}")
        if it["fs"] < 28: bad.append(f"font {it['fs']:.0f}px<28")
        if bad:
            out.append((t, it["text"], ", ".join(bad)))
    return out


async def cmd_check(a):
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b, pg, meta, errors = await open_page(p, a.html, a.query)
        dur = meta["duration"]
        steps = [round(i * a.step, 3) for i in range(int(dur / a.step) + 1) if i * a.step < dur]
        probs, empties, seen = [], [], set()
        first = None
        for t in steps:
            await seek(pg, t)
            items = await pg.evaluate("window.__audit()")
            if t == 0:
                first = items
            if not items:
                empties.append(t)
            for v in violations(items, t):
                key = (v[1], v[2].split(" ")[0])
                if key not in seen:
                    seen.add(key)
                    probs.append(v)
        await b.close()
    ok = True
    print(f"checked {len(steps)} instants over {dur}s")
    if errors:
        ok = False; print("PAGE ERRORS:", *errors, sep="\n  ")
    if not first:
        ok = False; print("FAIL frame 0 shows no text: the first frame is the thumbnail, put the hook on screen at t=0")
    else:
        print("ok   frame 0 hook:", " | ".join(i["text"] for i in first)[:120])
    for t, txt, why in probs:
        ok = False; print(f"FAIL t={t:5.2f}s '{txt}': {why}")
    long_gaps = [t for t in empties]
    if long_gaps:
        print(f"warn no readable text at {len(long_gaps)} instants (fine for pure visuals, bad if long): {long_gaps[:8]}")
    print("PASS" if ok else "FIX THE FAILS ABOVE")
    sys.exit(0 if ok else 1)


async def grab(a, times, guides=False):
    from playwright.async_api import async_playwright
    from PIL import Image
    import io
    q = a.query or ""
    if guides:
        q = (q + ("&" if q else "?") + "guides=1")
    async with async_playwright() as p:
        b, pg, meta, errors = await open_page(p, a.html, q)
        if not times:
            dur = meta["duration"]
            times = [round(dur * (i + 0.5) / a.n, 2) for i in range(a.n)]
            times[0] = 0.0
        ims = []
        for t in times:
            await seek(pg, t)
            ims.append((t, Image.open(io.BytesIO(await pg.screenshot(type="png"))).convert("RGB")))
        await b.close()
    return ims


async def cmd_sheet(a):
    from PIL import Image, ImageDraw
    times = [float(x) for x in a.times.split(",")] if a.times else None
    ims = await grab(a, times, a.guides)
    cols = min(6, len(ims)); rows = math.ceil(len(ims) / cols)
    tw, th = 300, 533
    sheet = Image.new("RGB", (cols * (tw + 10) + 10, rows * (th + 46) + 10), "white")
    d = ImageDraw.Draw(sheet)
    for i, (t, im) in enumerate(ims):
        x, y = 10 + (i % cols) * (tw + 10), 10 + (i // cols) * (th + 46)
        sheet.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
        d.text((x + 4, y + th + 8), f"{t:.2f}s", fill="black")
    sheet.save(a.out, quality=90)
    print("sheet", a.out)


async def cmd_stills(a):
    os.makedirs(a.out, exist_ok=True)
    ims = await grab(a, [float(x) for x in a.times.split(",")], a.guides)
    for t, im in ims:
        f = os.path.join(a.out, f"t{t:06.2f}.png"); im.save(f); print(f)


async def cmd_cover(a):
    ims = await grab(a, [a.t])
    im = ims[0][1]
    W, H = im.size
    top = a.top if a.top is not None else min(200, H - round(W * 1.25))  # keep the header off the edge
    im.crop((0, top, W, top + round(W * 1.25))).save(a.out, quality=95, subsampling=0)
    print("cover", a.out)


def cmd_beats(a):
    try:
        import librosa, numpy as np
    except ImportError:
        sys.exit("pip install --break-system-packages librosa")
    y, sr = librosa.load(a.track, sr=22050, mono=True, offset=a.start, duration=(a.to - a.start) if a.to else None)
    tempo, frames = librosa.beat.beat_track(y=y, sr=sr, units="frames", tightness=120)
    times = librosa.frames_to_time(frames, sr=sr) + a.start
    tempo = float(np.atleast_1d(tempo)[0])
    if len(times) > 4:  # least-squares fit: exact period and phase, no drift
        idx = np.arange(len(times)); period, off = np.polyfit(idx, times, 1)
    else:
        period, off = 60 / tempo, times[0] if len(times) else 0
    onset = librosa.onset.onset_strength(y=y, sr=sr)
    strength = [float(onset[min(len(onset) - 1, f)]) for f in frames]
    bars = sorted(range(0, len(times), 4), key=lambda i: -sum(strength[i:i + 4]))[:5]
    rms = librosa.feature.rms(y=y)[0]; rt = librosa.frames_to_time(np.arange(len(rms)), sr=sr) + a.start
    jump = np.diff(np.convolve(rms, np.ones(20) / 20, mode="same"))
    drop = float(rt[int(np.argmax(jump))])
    res = {"bpm": round(60 / period, 3), "period": round(float(period), 5), "first_beat": round(float(off), 4),
           "drop_guess": round(drop, 2), "strongest_bars_at": [round(float(times[i]), 3) for i in bars],
           "beats": [round(float(t), 3) for t in times[:64]]}
    print(json.dumps(res, indent=1))


def cmd_mix(a):
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.video]).decode().strip())
    af = f"afade=t=in:st=0:d=0.04,afade=t=out:st={max(0, dur - a.fade):.3f}:d={a.fade},loudnorm=I={a.lufs}:TP=-1.0:LRA=11"
    tmp = a.out + ".part.mp4"
    subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", a.video, "-ss", str(a.offset), "-t", f"{dur:.3f}", "-i", a.track,
                           "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", af, "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                           "-shortest", "-movflags", "+faststart", tmp])
    os.replace(tmp, a.out)
    print("mixed", a.out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = ap.add_subparsers(dest="cmd", required=True)
    r = sp.add_parser("render"); r.add_argument("html"); r.add_argument("out")
    r.add_argument("--query", default=""); r.add_argument("--start", type=float, default=0); r.add_argument("--end", type=float)
    r.add_argument("--crf", type=int, default=16); r.add_argument("--preset", default="veryfast")
    c = sp.add_parser("check"); c.add_argument("html"); c.add_argument("--query", default=""); c.add_argument("--step", type=float, default=0.2)
    s = sp.add_parser("sheet"); s.add_argument("html"); s.add_argument("out"); s.add_argument("--times"); s.add_argument("--n", type=int, default=12)
    s.add_argument("--guides", action="store_true"); s.add_argument("--query", default="")
    st = sp.add_parser("stills"); st.add_argument("html"); st.add_argument("out"); st.add_argument("--times", required=True)
    st.add_argument("--guides", action="store_true"); st.add_argument("--query", default="")
    cv = sp.add_parser("cover"); cv.add_argument("html"); cv.add_argument("out"); cv.add_argument("--t", type=float, default=0.0); cv.add_argument("--query", default=""); cv.add_argument("--top", type=int)
    bt = sp.add_parser("beats"); bt.add_argument("track"); bt.add_argument("--from", dest="start", type=float, default=0); bt.add_argument("--to", type=float)
    mx = sp.add_parser("mix"); mx.add_argument("video"); mx.add_argument("track"); mx.add_argument("out")
    mx.add_argument("--offset", type=float, default=0); mx.add_argument("--fade", type=float, default=1.0); mx.add_argument("--lufs", type=float, default=-14)
    a = ap.parse_args()
    if a.cmd in ("beats",): return cmd_beats(a)
    if a.cmd == "mix": return cmd_mix(a)
    asyncio.run({"render": cmd_render, "check": cmd_check, "sheet": cmd_sheet, "stills": cmd_stills, "cover": cmd_cover}[a.cmd](a))


if __name__ == "__main__":
    main()
