import numpy as np, sys
from PIL import Image
chars = " .:-=+*#%@"
def show(path, cols=96, rows=30):
    im = Image.open(path).convert("L").resize((cols, rows))
    a = np.asarray(im)
    print("=== %s (brightness mean=%.0f) ===" % (path, a.mean()))
    for r in range(rows):
        line = "".join(chars[min(9, int(v/256*10))] for v in a[r])
        print(line)
    # color stats
    imc = np.asarray(Image.open(path).convert("RGB"))
    print("mean RGB=%.0f,%.0f,%.0f  max=%.0f" % (imc[:,:,0].mean(), imc[:,:,1].mean(), imc[:,:,2].mean(), imc.max()))
    print()
for p in sys.argv[1:]:
    show(p)
