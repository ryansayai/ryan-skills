import sys, asyncio, subprocess
from playwright.async_api import async_playwright
a,b=int(sys.argv[1]),int(sys.argv[2])
async def main():
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-',
        '-c:v','libx264','-preset','medium','-crf','13','-pix_fmt','yuv420p','-threads','1',f'seg_{a:05d}.mp4'],stdin=subprocess.PIPE)
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg=await br.new_page(viewport={'width':1080,'height':1920})
        pg.on('pageerror',lambda e:print('pageerror:',e,flush=True))
        await pg.goto('file://ABS_PATH/index.html'); await pg.evaluate('document.fonts.ready')
        for i in range(a,b):
            await pg.evaluate(f'renderAt({i/30},{i})')
            ff.stdin.write(await pg.screenshot(type='jpeg',quality=100))
            if i%100==0: print('frame',i,flush=True)
        await br.close()
    ff.stdin.close(); ff.wait(); print('seg',a,'DONE',flush=True)
asyncio.run(main())
