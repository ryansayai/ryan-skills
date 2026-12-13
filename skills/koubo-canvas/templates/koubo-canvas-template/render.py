# usage: python3 render.py start_frame end_frame [out]   |  python3 render.py still t1,t2,... out.jpg
import sys, asyncio, subprocess, os
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1920, 1080
async def frames(a, b, out):
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-',
                           '-c:v', 'libx264', '-preset', 'medium', '-crf', '13', '-pix_fmt', 'yuv420p', '-threads', '1', out], stdin=subprocess.PIPE)
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width': W, 'height': H})
        pg.on('pageerror', lambda e: print('pageerror:', e, flush=True))
        await pg.goto(f'file://{HERE}/index.html'); await pg.evaluate('document.fonts.ready')
        for i in range(a, b):
            await pg.evaluate(f'renderAt({i/30},{i})')
            ff.stdin.write(await pg.screenshot(type='jpeg', quality=100))
            if i % 150 == 0: print('frame', i, flush=True)
        await br.close()
    ff.stdin.close(); ff.wait(); print('seg', a, 'DONE', flush=True)
async def stills(ts, out):
    from PIL import Image, ImageDraw
    ims = []
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width': W, 'height': H})
        pg.on('pageerror', lambda e: print('pageerror:', e, flush=True))
        await pg.goto(f'file://{HERE}/index.html'); await pg.evaluate('document.fonts.ready')
        for t in ts:
            await pg.evaluate(f'renderAt({t},{int(t*30)})')
            await pg.screenshot(path='/tmp/_s.jpg', type='jpeg', quality=90)
            im = Image.open('/tmp/_s.jpg').resize((640, 360)); d = ImageDraw.Draw(im)
            d.rectangle((0, 0, 70, 20), fill=(0, 0, 0)); d.text((4, 4), f'{t:.2f}s', fill=(255, 220, 80)); ims.append(im)
        await br.close()
    cols = 3; rows = (len(ims) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * 640, rows * 360), 'black')
    for k, im in enumerate(ims): sheet.paste(im, ((k % cols) * 640, (k // cols) * 360))
    sheet.save(out, quality=88)
if sys.argv[1] == 'still':
    asyncio.run(stills([float(x) for x in sys.argv[2].split(',')], sys.argv[3]))
else:
    a, b = int(sys.argv[1]), int(sys.argv[2])
    asyncio.run(frames(a, b, sys.argv[3] if len(sys.argv) > 3 else f'seg_{a:05d}.mp4'))
