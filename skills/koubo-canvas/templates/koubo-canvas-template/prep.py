"""Extract footage frames and person cutouts.
usage: python3 prep.py in.mp4 start dur [cut_ranges like 3-9,20-30 (seconds, relative)]"""
import sys, os, subprocess, glob
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from matte import matte
src, st, du = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
ranges = []
if len(sys.argv) > 4 and sys.argv[4]:
    for r in sys.argv[4].split(","):
        a, b = r.split("-"); ranges.append((float(a), float(b)))
CUT_BOTTOM = int(os.environ.get('CUT_BOTTOM', '0'))  # y (1080p) of the burned-subtitle band top, 0 = none
os.makedirs("fr", exist_ok=True); os.makedirs("cut", exist_ok=True)
if not glob.glob("fr/*.jpg"):
    subprocess.run(["ffmpeg", "-v", "error", "-ss", str(st), "-i", src, "-t", str(du), "-vf",
                    os.environ.get("VF","fps=30,scale=1920:1080:flags=lanczos"), "-q:v", "1", "-qmin", "1", "fr/%05d.jpg"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(st), "-i", src, "-t", str(du), "-vn", "-af", f"afade=t=out:st={max(0,du-.15)}:d=0.15", "-c:a", "aac", "-b:a", "192k", "a.m4a"], check=True)
n = len(glob.glob("fr/*.jpg")); print("frames", n, flush=True)
prev = None
for a, b in ranges:
    prev = None
    for i in range(int(a * 30) + 1, min(n, int(b * 30) + 1) + 1):
        out = f"cut/{i:05d}.png"
        im = Image.open(f"fr/{i:05d}.jpg").convert("RGB")
        m = np.asarray(matte(im.resize((960, 540)), feather=.8)).astype(np.float32)
        prev = m if prev is None else .55 * m + .45 * prev       # temporal smoothing against flicker
        mm = Image.fromarray(prev.clip(0, 255).astype(np.uint8)).resize((1920, 1080), Image.BILINEAR).filter(ImageFilter.GaussianBlur(1.2))
        if CUT_BOTTOM:  # burned-in subtitles live below this line: never let them into the cutout
            a_ = np.asarray(mm).copy(); a_[CUT_BOTTOM:] = 0; mm = Image.fromarray(a_)
        rgba = im.copy(); rgba.putalpha(mm); rgba.save(out, compress_level=1)
        if i % 60 == 0: print("cut", i, flush=True)
print("done")
