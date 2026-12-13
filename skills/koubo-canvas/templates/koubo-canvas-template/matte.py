"""Person matte with u2net_human_seg (onnx). Usage: matte.py in.jpg out_mask.png [out_preview.jpg]"""
import sys, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
_S = None
def sess():
    global _S
    if _S is None:
        o = ort.SessionOptions(); o.intra_op_num_threads = 2
        _S = ort.InferenceSession("/home/claude/models/u2net_human_seg.onnx", o, providers=["CPUExecutionProvider"])
    return _S
def matte(img: Image.Image, feather=1.2) -> Image.Image:
    s = sess()
    x = np.asarray(img.convert("RGB").resize((320, 320), Image.LANCZOS)).astype(np.float32) / 255.0
    x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
    x = x.transpose(2, 0, 1)[None].astype(np.float32)
    y = s.run(None, {s.get_inputs()[0].name: x})[0][0, 0]
    y = (y - y.min()) / max(y.max() - y.min(), 1e-6)
    m = Image.fromarray((y * 255).astype(np.uint8)).resize(img.size, Image.BILINEAR)
    # tighten edge: contrast curve then slight blur
    a = np.asarray(m).astype(np.float32) / 255
    a = np.clip((a - 0.35) / 0.4, 0, 1)
    m = Image.fromarray((a * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(feather))
    return m
if __name__ == "__main__":
    im = Image.open(sys.argv[1]); m = matte(im); m.save(sys.argv[2])
    if len(sys.argv) > 3:
        bg = Image.new("RGB", im.size, (40, 40, 44))
        Image.composite(im.convert("RGB"), bg, m).save(sys.argv[3])
