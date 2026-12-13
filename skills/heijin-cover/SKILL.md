---
name: "heijin-cover"
description: "给口播视频做黑金风封面（抖音竖屏 9:16 / 主页 3:4）时使用：红点引子+两行引号大标题+金色发光核心词+两句金色关键词解释+金棕底图+Ryan署名，按模板渲染出高清 PNG。"
---

# 黑金封面（Ryan的硅基补全计划）

用户已认可的封面风格：「自欺」（萨特）参考图 →「认知负债」→「社会学」三张都按这套做。用户说「做个封面」「延续之前风格」「黑金封面」时，直接按本文件出图，不要换成界面风或别的风格。

## 0. 先定两件事

1. **尺寸**：用户说「竖屏抖音尺寸」就只出 9:16（1080×1920）；没说时默认出 9:16，3:4（1080×1440）只在用户要、或要用在主页网格 / 小红书时再出。
2. **文案**：从口播稿里提炼（见第 2 节），不用问用户；做完在回复里给一个备选标题方向即可。

## 1. 视觉 DNA（不要改）

- 底色近黑 `#0a0908`，顶部和中部各一团很淡的暖棕径向光；四角 30px 的 L 形取景角标，颜色 `#B99A5E`，3px。
- 主色只有三种：暖白 `#F2EDE4`（大标题、正文）、金色渐变（核心词）、金色 `#E9B95E`（正文里的关键词）。红点 `#E5432B` 只用在第一行引子前；署名下的 `INFO → JUDGMENT` 用橙 `#FF5A1F`。
- 核心词金色渐变：`linear-gradient(180deg,#FBEBC3 0%,#EEC77A 30%,#D9A24C 62%,#9C6624 100%)` + `background-clip:text`；发光不用 text-shadow，而是在背后叠一层同字 `rgba(230,160,70,.55)` + `blur(34px)`。
- 字体：中文 Noto Sans CJK SC（900/800 字重），英文 Inter。环境里没有苹方，交付时说明字体替换。
- 底图：和主题相关的真实图像（名画、人物老照片、论文配图），做成金棕色调，从黑底里淡出来，占画面下部；用 `mix-blend-mode:screen` 叠在黑底上。
- 署名居中：「Ryan的硅基补全计划」36px/800 白字 +「INFO → JUDGMENT」15px 橙色、字距 .42em；背后垫一团暗色径向渐变，压在底图上也看得清。

## 2. 文案公式（从上到下 6 行）

| 位置 | 写什么 | 规则 | 例子 |
|---|---|---|---|
| 引子（红点） | 出处或场景，一句话勾起好奇 | 12–16 字，40px | 萨特在咖啡馆里看穿的一句话 / MIT 给 54 个人戴上脑电帽后发现 / 你刷到的每个爆款，背后都站着它 |
| 大标题 2 行 | 第一行用「」括一句大家常说的话或常见做法，第二行揭穿它 | 每行 ≤ 8 个字，108px，暖白 | 「我就是这样」/ 是对自己撒的谎；「先让 AI 写一版」/ 是大脑在悄悄欠债；「最没用的专业」/ 正在替别人搞钱 |
| 分隔线 | 一条两端渐隐的金线 | — | — |
| 核心词 | 视频要讲的那个概念 | 2–4 个字，金色渐变发光，200–290px（字越少越大） | 自欺 / 认知负债 / 社会学 |
| 英文行 | 概念的英文，或「英文 · 出处」 | 全大写、宽字距，金色 | BAD FAITH · MAUVAISE FOI / COGNITIVE DEBT · MIT MEDIA LAB / SOCIOLOGY |
| 解释 2 行 | 把概念讲成大白话，第二行常用对照句式 | 每行 ≤ 19 字，38–41px；2–3 个关键词标金色 | 「我内向」是事实，「所以只能这样」是选择；借来的思路，不会在你脑子里留痕；书只要三十几块，人设课收三万多 |

文案禁忌：
- 封面上不写查不到出处的数字或断言（例如「就业率垫底」这类说法），钩子靠反差和引号句，不靠编数据。
- 不出现「股票」「基金」等理财词，需要时用英文。
- 不说、不暗示稿子是 AI 写的。
- 「」引号句要像观众自己会说的话，第二行要真的翻转它，不是重复。

## 3. 底图怎么做

按主题选一种，都输出成黑底 PNG，模板里用 screen 叠加：

1. **人物老照片 / 名画 → 金棕双色调**（社会学那张：费孝通、戈夫曼、鲍德里亚三人并排）。
2. **线描 / 论文配图 → 反相成金色线稿**（认知负债那张：论文 Figure 4 受试者戴脑电帽）。
3. 名画、雕塑优先用公有领域作品；人物照用 Wikimedia Commons。

```python
# make_art.py —— 底图处理（PIL + numpy）
from PIL import Image, ImageOps, ImageFilter
import numpy as np

def duo(img, size):
    """照片/名画 → 金棕双色调（黑→深棕→金→浅金）"""
    g = ImageOps.autocontrast(img.convert('L'), cutoff=1).resize(size, Image.LANCZOS)
    g = g.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    a = np.clip((np.array(g)/255 - .06)/.94, 0, 1)**1.15
    xs = [0, .45, .75, 1]; cols = np.array([(6,5,4),(96,64,30),(196,150,86),(250,226,176)], float)
    return np.stack([np.interp(a, xs, cols[:, c]) for c in range(3)], -1)

def oval(w, h, cy=.42, rx=.52, ry=.7):
    """椭圆渐隐 + 顶部渐隐，去掉照片的方框感（浅色墙面背景必须加）"""
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.sqrt(((xx/w-.5)/rx)**2 + ((yy/h-cy)/ry)**2)
    return (np.clip((1-d)*1.8, 0, 1)**1.4) * np.clip((yy/h)/.22, 0, 1)

def lineart(img):
    """白底线描 → 黑底金线（反相后乘金色，四边渐隐）"""
    g = ImageOps.invert(ImageOps.autocontrast(img.convert('L'), cutoff=1))
    a = np.clip((np.array(g)/255 - .08)/.92, 0, 1)**1.15
    glow = np.array(Image.fromarray((a*255).astype('uint8')).filter(ImageFilter.GaussianBlur(3)))/255
    v = np.clip(a*.95 + glow*.35, 0, 1); H, W = v.shape; yy, xx = np.mgrid[0:H, 0:W]
    ss = lambda e0, e1, x: (lambda t: t*t*(3-2*t))(np.clip((x-e0)/(e1-e0), 0, 1))
    al = ss(0, .42, yy/H) * ss(0, .2, xx/W) * (1-ss(.78, 1, xx/W)) * (1-ss(.82, 1, yy/H))
    return (v[..., None]*np.array([236,196,128])*al[..., None]).clip(0, 255).astype('uint8')

# 多人并排（1080×440 横条）：中间主角大一点、亮一点，两侧压暗到 0.7
# items = [(路径, 裁切框, 尺寸, x, y, 亮度, ry)]
def strip(items, W=1080, H=440):
    c = np.zeros((H, W, 3))
    for f, crop, size, x, y, gain, ry in items:
        rgb = duo(Image.open(f).crop(crop), size)*gain; m = oval(*size, ry=ry)
        c[y:y+size[1], x:x+size[0]] = np.maximum(c[y:y+size[1], x:x+size[0]], rgb*m[..., None])
    return Image.fromarray(c.clip(0, 255).astype('uint8'))
```

## 4. 找图（真实来源，不要画）

- **人物照**：在内置浏览器打开任一 en.wikipedia.org 页面，用 javascript_tool 调 API 拿原图地址：`/w/api.php?action=query&titles=名字&prop=pageimages&piprop=original&format=json`；候选不够时搜 Commons：`https://commons.wikimedia.org/w/api.php?origin=*&action=query&generator=search&gsrnamespace=6&gsrsearch=名字&prop=imageinfo&iiprop=url|size&format=json`。先看一眼再用（Commons 里有业余手绘像，不能当照片用）。缩略图只能用标准宽度（如 960px），自定义宽度会报错。
- **书封**：在豆瓣任一图书页里 fetch `/j/subject_suggest?q=书名` 拿 id 和封面，把地址里的 `/s/public/` 换成 `/l/public/` 是大图；豆瓣图片要在豆瓣页面里加载（防盗链）。
- **截图取图法**：resize_window 设 800×1000；用 JS 把 body 清空、把图片放在 (0,0)（img.onload 用 Promise 返回尺寸，不要用 requestAnimationFrame，会卡住）；先拍一张 scale 0.1 的废图（截图会落后一帧），再拍 scale 1 的正式图，保存的文件才是全分辨率，本地按尺寸裁出来。用完 resize_window 回 desktop。
- 容器里的 shell 连不上这些站，都走浏览器；不要用 WebFetch 下载图片。

## 5. 模板（每期只改 CFG）

存成 `cover.html`，底图放同目录 `art.png`。`#916` 出抖音竖屏，`#34` 出 3:4。超宽的行会自动等比缩小。

```html
<!doctype html>
<html><head><meta charset="utf-8">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;overflow:hidden;background:#0a0908}
body{position:relative;font-family:"Noto Sans CJK SC",sans-serif;-webkit-font-smoothing:antialiased;color:#F2EDE4}
.c{position:absolute;left:0;width:1080px;text-align:center;white-space:nowrap}
#bg{position:absolute;inset:0;background:
  radial-gradient(ellipse 70% 32% at 50% 44%,rgba(120,80,30,.20),rgba(0,0,0,0) 70%),
  radial-gradient(ellipse 90% 45% at 50% 4%,rgba(40,30,20,.55),rgba(0,0,0,0) 70%),
  linear-gradient(#0d0b09,#080706)}
.k{position:absolute;width:30px;height:30px;border:0 solid #B99A5E}
.gold{background:linear-gradient(180deg,#FBEBC3 0%,#EEC77A 30%,#D9A24C 62%,#9C6624 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hl{color:#E9B95E}
#ctx{font:800 40px "Noto Sans CJK SC";color:#EDE7DC}
#ctx .dot{display:inline-block;width:13px;height:13px;border-radius:50%;background:#E5432B;vertical-align:middle;margin:-6px 18px 0 0;box-shadow:0 0 12px rgba(229,67,43,.7)}
#ttl{font:900 108px/1.13 "Noto Sans CJK SC";letter-spacing:.01em}
#div{position:absolute;left:190px;width:700px;height:2px;background:linear-gradient(90deg,rgba(201,162,90,0),rgba(201,162,90,.85) 50%,rgba(201,162,90,0))}
#wg{color:rgba(230,160,70,.55);filter:blur(34px)}
#w,#wg{font:900 226px/1 "Noto Sans CJK SC";letter-spacing:.01em}
#en{font:700 27px Inter;color:#D7B26B}
.ln{font:800 41px "Noto Sans CJK SC";text-shadow:0 2px 14px rgba(0,0,0,.9)}
#img{position:absolute;left:0;width:1080px;mix-blend-mode:screen;filter:brightness(1.15)}
#fade{position:absolute;left:0;width:1080px;height:260px;background:linear-gradient(rgba(10,9,8,0),rgba(10,9,8,.88))}
#brand .back{position:absolute;left:290px;top:-34px;width:500px;height:140px;background:radial-gradient(ellipse 50% 50% at 50% 50%,rgba(8,7,6,.85),rgba(8,7,6,0) 100%)}
#brand .nm{position:relative;font:800 36px "Noto Sans CJK SC";color:#F5F1EA;text-shadow:0 2px 16px rgba(0,0,0,.9)}
#brand .sl{position:relative;font:700 15px Inter;letter-spacing:.42em;color:#FF5A1F;margin-top:8px;padding-left:.42em}
</style></head><body>
<div id="bg"></div><img id="img"><div id="fade"></div>
<div class="k" id="k1" style="border-left-width:3px;border-top-width:3px"></div>
<div class="k" id="k2" style="border-right-width:3px;border-top-width:3px"></div>
<div class="k" id="k3" style="border-left-width:3px;border-bottom-width:3px"></div>
<div class="k" id="k4" style="border-right-width:3px;border-bottom-width:3px"></div>
<div id="ctx" class="c"><span class="dot"></span><span id="ctxT"></span></div>
<div id="ttl" class="c"></div>
<div id="div"></div>
<div id="wg" class="c"></div><div id="w" class="c gold"></div>
<div id="en" class="c"></div>
<div id="l1" class="c ln"></div><div id="l2" class="c ln"></div>
<div id="brand" class="c"><div class="back"></div><div class="nm">Ryan的硅基补全计划</div><div class="sl">INFO → JUDGMENT</div></div>
<script>
// ======== 每期只改这里 ========
const CFG={
  ctx:'你刷到的每个爆款，背后都站着它',
  title:'「最没用的专业」<br>正在替别人搞钱',
  word:'社会学',
  en:'SOCIOLOGY',
  l1:'<span class="hl">人设</span>、<span class="hl">私域</span>、<span class="hl">种草</span>，全是社会学的活',
  l2:'书只要<span class="hl">三十几块</span>，人设课收<span class="hl">三万多</span>',
  img:'art.png'
};
// ==============================
const mode=location.hash.slice(1)||'916';
const L={'34': {H:1440,ctx:126,ttl:205,div:498,w:545,wf:226,en:812,enF:27,l1:892,l2:958,lf:41,img:900,brand:1296,k:[48,48,1392],wMax:860,lowMax:860},
         '916':{H:1920,ctx:300,ttl:372,div:666,w:700,wf:224,en:950,enF:24,l1:1010,l2:1068,lf:38,img:1080,brand:1392,k:[64,236,1500],wMax:720,lowMax:720}}[mode];
const $=id=>document.getElementById(id);
document.body.style.height=document.documentElement.style.height=L.H+'px';
$('ctxT').textContent=CFG.ctx; $('ttl').innerHTML=CFG.title; $('w').textContent=$('wg').textContent=CFG.word;
$('en').textContent=CFG.en; $('l1').innerHTML=CFG.l1; $('l2').innerHTML=CFG.l2; $('img').src=CFG.img;
const at=(id,y)=>$(id).style.top=y+'px';
['ctx','ttl','div','en','l1','l2','brand'].forEach(k=>at(k,L[k])); at('w',L.w); at('wg',L.w); at('img',L.img); at('fade',L.H-260);
$('w').style.fontSize=$('wg').style.fontSize=L.wf+'px'; $('l1').style.fontSize=$('l2').style.fontSize=L.lf+'px';
$('en').style.fontSize=L.enF+'px'; const sp=CFG.en.length>14?.34:.62; $('en').style.letterSpacing=sp+'em'; $('en').style.paddingLeft=sp+'em';
// 自动缩字：超出最大宽度就等比缩小
function fit(id,maxW){const e=$(id);const r=document.createRange();r.selectNodeContents(e);const w=r.getBoundingClientRect().width;if(w>maxW){e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*maxW/w+'px';}}
fit('ttl',864); ['w','wg'].forEach(id=>fit(id,L.wMax)); ['en','l1','l2'].forEach(id=>fit(id,L.lowMax)); fit('ctx',864);
const [x,t,b]=L.k; [['k1',x,t],['k2',1080-x-30,t],['k3',x,b-30],['k4',1080-x-30,b-30]].forEach(([id,X,Y])=>{$(id).style.left=X+'px';$(id).style.top=Y+'px';});
</script>
</body></html>
```

底图位置：模板默认底图顶边在 9:16 的 y=1080、3:4 的 y=900，宽 1080。单张竖图（名画、单人照）先用 `duo()` + `oval()` 做成 1080 宽、400–600 高的黑底横图再放进来；多人用 `strip()`。

## 6. 版式与安全区（数字已调好，不要动）

- **9:16（1080×1920）**：引子 y300 → 标题 y372（两行到 ~616）→ 金线 y666 → 核心词 y700（224px）→ 英文 y950 → 解释 y1010 / y1068 → 底图 y1080 起 → 署名 y1392。角标在 (64,236)–(1016,1500)。
  - 抖音禁区：x<53、x>1027、y<230、y>1586；右侧按钮列 x>900 且 y 830–1600 不放字。所以 y≥830 的核心词、英文、解释行最大宽 720（居中后右边缘 ≤900），标题最大宽 864。
  - 主页网格会裁成中间 3:4（y240–1680），标题和核心词都在这个范围里。
- **3:4（1080×1440）**：引子 y126 → 标题 y205 → 金线 y498 → 核心词 y545（226px）→ 英文 y812 → 解释 y892 / y958 → 底图 y900 起 → 署名 y1296，角标内缩 48。

## 7. 渲染与检查

```python
# render_cover.py  用法: python3 render_cover.py cover.html 916|34 out.png
# 同时输出 out_check.jpg：红色=平台禁区，黄框=右侧按钮列，蓝框=主页 3:4 裁切
import sys, asyncio, os
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
html, mode, out = os.path.abspath(sys.argv[1]), sys.argv[2], sys.argv[3]
H = 1920 if mode == '916' else 1440
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--allow-file-access-from-files'])
        pg = await br.new_page(viewport={'width': 1080, 'height': H})
        await pg.goto(f'file://{html}#{mode}'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(400)
        await pg.screenshot(path=out); await br.close()
asyncio.run(main())
im = Image.open(out).convert('RGBA'); ov = Image.new('RGBA', im.size, (0,0,0,0)); d = ImageDraw.Draw(ov)
if mode == '916':
    for r in [(0,0,53,1920),(1027,0,1080,1920),(0,0,1080,230),(0,1586,1080,1920)]: d.rectangle(r, fill=(255,0,0,80))
    d.rectangle((900,830,1080,1600), outline=(255,220,0,255), width=4); d.rectangle((0,240,1079,1680), outline=(0,200,255,255), width=4)
Image.alpha_composite(im, ov).convert('RGB').resize((540, H//2)).save(out.rsplit('.',1)[0]+'_check.jpg', quality=88)
```

出图后必须 Read 一遍 `_check.jpg`：文字不进红区、不进黄框；底图里的人脸不被标题或署名压住；金色核心词不糊、不溢出。

## 8. 交付

- PNG，1080×1920（抖音竖屏），文件名 `主题_封面_9x16.png`；要 3:4 时另给 `主题_封面_3x4.png`。用 SendUserFile 以 render 方式发给用户。
- 回复里只讲：引子、标题、核心词、两句解释分别写了什么，底图用的是谁 / 哪张图（来源），安全区已检查；最后给一个备选标题方向（例如换成数字或价格反差做钩子）。

## 9. 变体：「神奇的数字」系列

数字类视频（如 4167、37%、6%）沿用「4167」封面的版式：顶部金色「神奇的数字」，中间发光大数字（放在核心词位置，Inter Display 900，金色渐变），下面一行「请记住这个数字。」。其余（黑底、角标、署名、安全区）同本文件。