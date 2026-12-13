# Key-card options sheet: for each variant, 3 full frames + an entrance strip (cropped top-left)
import sys, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw, ImageFont
HERE = '/home/claude/s1/proj'
FB = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
FR = '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
OPTS = [('A', '方案 A · 烟灰标题卡', '学自 1:46 左上角「项目 · 做视频」：深色半透明底、发丝细边、顶部一道内光；小标签 → 大标题 → 英文三层'),
        ('B', '方案 B · 银蓝实心条', '学自 0:52「大脑不一样 · 脾气就不一样」金条，换成银蓝金属色：条从左往右刷出来，深色字压在条上'),
        ('C', '方案 C · 无框角标', '学自卡片底部的 L 形刻线：不画边框，只有四个角标从外往里收；底下一层看不出边界的暗色渐变')]
FULL = [1.6, 28.2, 52.8]
STRIP = [24.6, 24.68, 24.78, 24.9, 25.02, 25.15, 25.4, 25.9]   # entrance of 「直击盲区」
async def main(out):
    res = {}
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width': 1920, 'height': 1080})
        pg.on('pageerror', lambda e: print('pageerror:', e, flush=True))
        await pg.goto(f'file://{HERE}/index.html'); await pg.evaluate('document.fonts.ready')
        for code, *_ in OPTS:
            await pg.evaluate(f"document.body.dataset.kc='{code}'")
            fulls, strip = [], []
            for t in FULL + STRIP:
                await pg.evaluate(f'renderAt({t},{int(t*30)})')
                await pg.screenshot(path='/tmp/_k.png'); im = Image.open('/tmp/_k.png').convert('RGB')
                if t in FULL and len(fulls) < 3: fulls.append(im.resize((800, 450), Image.LANCZOS))
                else: strip.append(im.crop((0, 0, 900, 300)).resize((300, 100), Image.LANCZOS))
            res[code] = (fulls, strip)
        await br.close()
    pad, cw, ch = 18, 800, 450
    sw, sh = 300, 100
    rowh = 40 + 30 + ch + 12 + sh + 26 + pad
    W = 3 * cw + 4 * pad; H = 100 + len(OPTS) * rowh
    sheet = Image.new('RGB', (W, H), (16, 16, 18)); d = ImageDraw.Draw(sheet)
    d.text((pad, 20), '左上角关键词卡片 · 三选一（都照参考片的标题卡做，不再用圆角胶囊 + 蓝边 + 发光点）', font=ImageFont.truetype(FB, 30), fill=(240, 240, 240))
    d.text((pad, 62), '每个方案：上面三张是成片效果，下面一排是出场的逐帧（第 0–1.3 秒）：先模糊变清楚，标题一个字一个字浮出来，最后一道光扫过标题', font=ImageFont.truetype(FR, 19), fill=(150, 150, 158))
    fl, fs, ft = ImageFont.truetype(FB, 26), ImageFont.truetype(FR, 18), ImageFont.truetype(FR, 14)
    for r, (code, name, note) in enumerate(OPTS):
        y = 100 + r * rowh; fulls, strip = res[code]
        d.text((pad, y), name, font=fl, fill=(120, 180, 255)); d.text((pad + 330, y + 6), note, font=fs, fill=(160, 160, 168))
        y += 40 + 30 - 30
        for c, im in enumerate(fulls): sheet.paste(im, (pad + c * (cw + pad), y))
        y += ch + 12
        for k, im in enumerate(strip):
            x = pad + k * (sw + 8); sheet.paste(im, (x, y))
            d.text((x + 4, y + sh + 4), f'+{STRIP[k]-STRIP[0]:.2f}s', font=ft, fill=(150, 150, 158))
    sheet.save(out, quality=90); print(sheet.size)
asyncio.run(main(sys.argv[1]))
