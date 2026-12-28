import numpy as np
from PIL import Image
import os, json

frames = sorted(os.listdir('ref_frames'))
N = len(frames)
print("num frames:", N)

# For each frame: mean RGB, mean HSV, edge density, brightness
def load(f):
    im = Image.open(os.path.join('ref_frames', f)).convert('RGB')
    im = im.resize((160, 90))  # downsample
    a = np.asarray(im, dtype=np.float32)
    return a

prev = None
diffs = []
colors = []
edges = []
for i, f in enumerate(frames):
    a = load(f)
    mean = a.mean(axis=(0,1))
    colors.append(mean)
    # edge density via gradient
    gx = np.abs(np.diff(a, axis=1)).mean()
    gy = np.abs(np.diff(a, axis=0)).mean()
    edges.append((gx+gy)/2)
    if prev is not None:
        d = np.abs(a - prev).mean()
        diffs.append(d)
    prev = a

colors = np.array(colors)
edges = np.array(edges)
diffs = np.array(diffs)

print("\n=== mean RGB per frame (first 10) ===")
for i in range(0, min(10, N)):
    print(f"{frames[i]}: R={colors[i,0]:.0f} G={colors[i,1]:.0f} B={colors[i,2]:.0f}")

print("\n=== global mean RGB ===")
print("R=%.0f G=%.0f B=%.0f" % tuple(colors.mean(axis=0)))

print("\n=== edge density (line-art? higher = more lines) ===")
print("mean=%.2f min=%.2f max=%.2f" % (edges.mean(), edges.min(), edges.max()))

print("\n=== frame-to-frame diff (scene cuts) ===")
print("mean=%.2f std=%.2f max=%.2f" % (diffs.mean(), diffs.std(), diffs.max()))
# detect cuts: threshold at mean + 1.5*std
thr = diffs.mean() + 1.5*diffs.std()
cuts = [i+1 for i,d in enumerate(diffs) if d > thr]
print("cut threshold=%.2f, num cuts=%d" % (thr, len(cuts)))
print("cut frame indices (1-based, ~30fps):", cuts)

# dump per-frame data
data = {
  "colors": colors.tolist(),
  "edges": edges.tolist(),
  "diffs": diffs.tolist(),
}
with open("frame_analysis.json","w") as fh:
    json.dump(data, fh)
print("\nsaved frame_analysis.json")
