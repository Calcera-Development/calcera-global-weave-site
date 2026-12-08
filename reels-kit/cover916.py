#!/usr/bin/env python3
"""Reel cover for the profile grid: python3 cover916.py cover.html out.jpg

cover.html is a 1080x1350 feed-template post (same frame as every Calcera post; see examples/pause-industry/cover.html).
Instagram fits a reel cover to 9:16 and the profile grid shows its centre 3:4 crop (y 240-1680 of 1080x1920).
4:5 posts show their middle 1012.5 px in the grid. So the post is scaled by 1080/1012.5, placed at x -36, y 240,
and the dot grid continues around it: the reel tile then lines up exactly with the posts.
Output: 1440x2560 JPEG, quality 100, 4:4:4. Fonts and logo come from ./assets (run inside a kit project)."""
import re, sys, os, asyncio
from PIL import Image
from playwright.async_api import async_playwright

src, out = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
A = os.path.join(os.path.dirname(src), "assets")
FACES = (f"@font-face{{font-family:'Bricolage Grotesque';src:url(file://{A}/fonts/bricolage.woff2) format('woff2');font-weight:200 800}}"
         f"@font-face{{font-family:'Figtree';src:url(file://{A}/fonts/figtree.woff2) format('woff2');font-weight:300 900}}")
h = open(src).read()
m = re.search(r"<x-dc>(.*)</x-dc>", h, re.S) or re.search(r"<body[^>]*>(.*)</body>", h, re.S)
inner = re.sub(r"<link[^>]*fonts.googleapis[^>]*>", "", m.group(1)).replace("<helmet>", "").replace("</helmet>", "")
inner = re.sub(r'src="(?:/_blob/[0-9a-f]+|assets/logo-white\.svg)"', f'src="file://{A}/logo-white.svg"', inner)
s = 1080 / 1012.5
W, H, px, py = 1080 / s, 1920 / s, -33.75, 240 / s
page = f"""<!doctype html><html><head><meta charset='utf-8'><style>{FACES}
body{{margin:0;width:1080px;height:1920px;overflow:hidden}}
#wrap{{position:absolute;left:0;top:0;width:{W}px;height:{H}px;transform:scale({s});transform-origin:0 0;overflow:hidden;
background-color:#1560BD;background-image:radial-gradient(rgba(255,255,255,0.16) 1.6px,transparent 2.2px);background-size:34px 34px;background-position:{px + 17}px {py + 17}px}}
#post{{position:absolute;left:{px}px;top:{py}px;width:1080px;height:1350px}}
</style></head><body><div id='wrap'><div id='post'>{inner}</div></div></body></html>"""
tmp = out + ".html"; open(tmp, "w").write(page)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"))
        pg = await b.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=4)
        await pg.goto("file://" + tmp); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=out + ".png", clip={"x": 0, "y": 0, "width": 1080, "height": 1920})
        await b.close()
    Image.open(out + ".png").convert("RGB").resize((1440, 2560), Image.LANCZOS).save(out, "JPEG", quality=100, subsampling=0, optimize=True)
    os.remove(tmp); os.remove(out + ".png")
asyncio.run(main())
print("cover", out, "(check: crop y 320-2240 of the 1440x2560 file next to a post's centre 3:4 crop)")
