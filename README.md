# DSh · 视频帧分析实验

**简体中文** · [English](README.en.md) · [项目详情](https://a279679426.github.io/dsh-media-experiments.html)

## 怎么用 Python 把一帧画面转换成明暗字符图？

用字符明暗预览一张画面的构图，再查看逐帧分析数据与浏览器渲染脚本如何组织。

## 快速开始

准备一张自己的图片，命名为 `frame.png`。示例只用 Python、NumPy 和 Pillow。

```sh
python -m pip install numpy pillow
python ascii_view.py frame.png
```

终端会显示灰度字符预览与颜色统计。换一张更亮的图片，比较亮度均值和字符分布。

## 复现灰度样例

```sh
python -c "from PIL import Image; Image.new('L', (96,30), 128).save('flat.pgm')"
python ascii_view.py flat.pgm
```

## 使用说明

输入 96 × 30、所有像素灰度为 128 的 PGM 文件，终端显示平均亮度 128，RGB 均值为 128、128、128。

完整渲染另需浏览器环境和本地素材。请先核对各脚本读取的文件名和输出目录。

## 相关文件

[ascii_view.py](ascii_view.py) · [analyze_frames.py](analyze_frames.py) · [frame_analysis.json](frame_analysis.json) · [render_seq.mjs](render_seq.mjs)
