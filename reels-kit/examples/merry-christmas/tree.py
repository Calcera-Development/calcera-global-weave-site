import asyncio,base64,os
from playwright.async_api import async_playwright
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=await b.new_page()
        await pg.goto('file://'+os.path.abspath('index.html')); await pg.evaluate('document.fonts.ready')
        d=await pg.evaluate("""()=>{const c=document.createElement('canvas');c.width=3240;c.height=5760;const x=c.getContext('2d');x.scale(3,3);ART.tree(x,14.5,E.beat(16,113,.37),E.beat(20,113,.37),60/113,{bare:1});const o=document.createElement('canvas');o.width=3240;o.height=3000;o.getContext('2d').drawImage(c,0,-2280);return o.toDataURL('image/png')}""")
        open('out/tree.png','wb').write(base64.b64decode(d.split(',')[1])); await b.close()
asyncio.run(m())
