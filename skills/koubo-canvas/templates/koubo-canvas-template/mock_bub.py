# 1) chat-bubble colour options sheet  2) two-character big word position check
import sys, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = '/home/claude/s1/proj'
FB = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
FR = '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
OPTS = [('X', '现在 · 亮蓝气泡（太刺眼）', '#2f8cff 高饱和蓝底 + 浅蓝框标亮'),
        ('A', '方案 A · 石墨灰', '深灰底、白字；关键词浅蓝字 + 淡蓝底'),
        ('B', '方案 B · 雾蓝', '低饱和深蓝底；关键词白字 + 半透明白底'),
        ('C', '方案 C · 浅灰', '浅灰底、深色字（像聊天软件里对方的气泡）；关键词深蓝字'),
        ('D', '方案 D · 烟灰玻璃（推荐）', '和左上角卡片同一套：烟灰底 + 细边 + 顶部内光；关键词用卡片那种蓝色金属渐变字，不加框')]
TS = [22.6, 46.9]
async def main(out1, out2):
    res = []
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width': 1920, 'height': 1080})
        pg.on('pageerror', lambda e: print('pageerror:', e, flush=True))
        await pg.goto(f'file://{HERE}/index.html'); await pg.evaluate('document.fonts.ready')
        for code, *_ in OPTS:
            await pg.evaluate("delete document.body.dataset.bub" if code == 'X' else f"document.body.dataset.bub='{code}'")
            row = []
            for t in TS:
                await pg.evaluate(f'renderAt({t},{int(t*30)})')
                await pg.screenshot(path='/tmp/_b.png')
                row.append(Image.open('/tmp/_b.png').convert('RGB').resize((1040, 585), Image.LANCZOS))
            res.append(row)
        # big word check
        await pg.evaluate("document.body.dataset.bub='D'")
        chk = []
        for t in [27.15, 27.8, 28.5, 29.2]:
            await pg.evaluate(f'renderAt({t},{int(t*30)})'); await pg.screenshot(path='/tmp/_b.png')
            chk.append((t, Image.open('/tmp/_b.png').convert('RGB').resize((720, 405), Image.LANCZOS)))
        await br.close()
    pad, lab = 18, 44
    W = 2 * 1040 + 3 * pad; rowh = lab + 585 + pad
    sheet = Image.new('RGB', (W, 100 + len(OPTS) * rowh), (16, 16, 18)); d = ImageDraw.Draw(sheet)
    d.text((pad, 20), '画布里的对话气泡换颜色 · 四选一（第一行是现在的样子，用来对比）', font=ImageFont.truetype(FB, 30), fill=(240, 240, 240))
    d.text((pad, 62), '左：方法 01（22.6 秒）  右：方法 02（46.9 秒）。只换气泡和气泡里的标亮，其他不动', font=ImageFont.truetype(FR, 19), fill=(150, 150, 158))
    fl, fs = ImageFont.truetype(FB, 25), ImageFont.truetype(FR, 18)
    for r, ((code, name, note), row) in enumerate(zip(OPTS, res)):
        y = 100 + r * rowh
        d.text((pad, y + 6), name, font=fl, fill=(150, 150, 158) if code == 'X' else (120, 180, 255)); d.text((pad + 400, y + 11), note, font=fs, fill=(160, 160, 168))
        for c, im in enumerate(row): sheet.paste(im, (pad + c * (1040 + pad), y + lab))
    sheet.save(out1, quality=90)
    W2 = 2 * 720 + 3 * pad
    s2 = Image.new('RGB', (W2, 100 + 2 * (405 + 40 + pad)), (16, 16, 18)); d2 = ImageDraw.Draw(s2)
    d2.text((pad, 20), '两个字的大字「痛点」往右挪：第一个字只被头发挡住一部分', font=ImageFont.truetype(FB, 28), fill=(240, 240, 240))
    d2.text((pad, 60), '规则：大字只有两个字时，起点放在脸的右边 200px；三个字及以上不变', font=ImageFont.truetype(FR, 19), fill=(150, 150, 158))
    for k, (t, im) in enumerate(chk):
        x = pad + (k % 2) * (720 + pad); y = 100 + (k // 2) * (405 + 40 + pad)
        d2.text((x, y + 6), f'0:{t:05.2f}', font=fs, fill=(160, 160, 168)); s2.paste(im, (x, y + 40))
    s2.save(out2, quality=90); print('ok')
asyncio.run(main(sys.argv[1], sys.argv[2]))
