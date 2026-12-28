# DSh Frame Analysis Lab

[简体中文](README.md) · **English** · [Project details](https://a279679426.github.io/en/dsh-media-experiments.html)

## How can I preview an image as ASCII art with NumPy and Pillow?

Inspect the composition of a frame as a small character grid, then explore how the frame analysis data and browser render scripts fit together.

## Quick start

Save an image you own as `frame.png`. The example needs only Python, NumPy and Pillow.

```sh
python -m pip install numpy pillow
python ascii_view.py frame.png
```

The terminal shows a grayscale character preview and color statistics. Try a brighter frame and compare its mean brightness and character distribution.

## Reproduce the grayscale test

```sh
python -c "from PIL import Image; Image.new('L', (96,30), 128).save('flat.pgm')"
python ascii_view.py flat.pgm
```

## Usage notes

A 96 × 30 PGM filled with gray level 128 returned mean brightness 128 and mean RGB values of 128, 128, 128.

Full rendering requires a browser environment and local media. Check the input filenames and output paths in each script first.

## Files and resources

[ascii_view.py](ascii_view.py) · [analyze_frames.py](analyze_frames.py) · [frame_analysis.json](frame_analysis.json) · [render_seq.mjs](render_seq.mjs)
