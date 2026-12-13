# koubo-canvas 工程模板（画布风）

配合 koubo-canvas skill 使用。把这个文件夹拷进新项目目录即可：

1. `fonts/`：按 SKILL.md 第 7 节的直链下载未来荧黑（Glow Sans SC ExtraBold/Heavy），放进 `fonts/`。
2. `python3 wall.py "本期主题英文" wall.png` 生成水印墙。
3. `CUT_BOTTOM=925 VF="fps=30,crop=1080:608:0:656,scale=1920:1080:flags=lanczos,unsharp=5:5:0.45" python3 prep.py 素材.mp4 起点 时长 "需要抠像的时间段"`
   抽帧 + 抠像（抠像模型 u2net_human_seg.onnx 放在 /home/claude/models/，matte.py 里的路径可改）。
4. 照 `scenes_sample.js` 写 `scenes.js`（CFG / CAM / CHAPS / TZ / PIP / BIG / CUES / BUILD）。
5. `python3 render.py still 1,5,9 check.jpg` 出静帧自查；`python3 render.py 0 807 seg_a.mp4` 分段渲染。
