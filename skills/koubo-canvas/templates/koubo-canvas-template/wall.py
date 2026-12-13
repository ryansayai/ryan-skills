"""Watermark wall for the canvas style: wide image so the camera can pan with parallax.
usage: python3 wall.py "TOPIC ENGLISH NAME" out.png"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
topic = sys.argv[1] if len(sys.argv) > 1 else "AI WORKFLOW"
out = sys.argv[2] if len(sys.argv) > 2 else "wall.png"
W, H, fs, rowh = 4200, 1500, 72, 90
fe = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf', fs)
toks = ['RYAN', 'ORIGINAL', topic, 'INFO → JUDGMENT']
lay = Image.new('L', (W, H), 0); d = ImageDraw.Draw(lay)
for r in range(H // rowh + 2):
    x = -((r * 257) % 900) - 80; y = r * rowh - 30; k = r % 4
    while x < W:
        tk = toks[k % 4]
        if k % 2 == 0:
            d.text((x, y), tk, font=fe, fill=17)                                   # solid
        else:
            d.text((x, y), tk, font=fe, fill=0, stroke_width=2, stroke_fill=24)    # outline
        x += d.textlength(tk, font=fe) + 56; k += 1
# depth-of-field: the wall sits behind the cards, so it is soft
a = np.array(lay.filter(ImageFilter.GaussianBlur(3.2))).astype(float)
yy, xx = np.mgrid[0:H, 0:W]
r = np.sqrt(((yy - H * .45) / (H * .62)) ** 2)
g = 1.06 - 0.30 * r ** 2
base = np.stack([(24 + a) * g, (24 + a) * g, (26 + a) * g], -1)
Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).save(out, quality=95)
print(out)
