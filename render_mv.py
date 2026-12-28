# -*- coding: utf-8 -*-
"""
原创音乐动画MV渲染器 —— 《疑心》
1280x720 @ 30fps, ~37.63s, 程序化生成(渐变/粒子/光效/转场/卡拉OK歌词)
"""
import numpy as np, math, os, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter

# ---------------- 全局常量 ----------------
W, H = 1280, 720
FPS = 30
DUR = 37.64
N = int(round(DUR * FPS))          # 1129 帧 -> 37.633s
OUT_DIR = "frames"
os.makedirs(OUT_DIR, exist_ok=True)

rng = np.random.default_rng(20261029)

# 坐标: px = X/W (0..1), py = Y/W (0..0.5625), 保证圆形不失真
XX, YY = np.mgrid[0:H, 0:W].astype(np.float32)
PX = YY / W                        # x -> 0..1
PY = XX / W                        # y -> 0..0.5625
ASPECT = H / W                      # 0.5625

# ---------------- 调色板 (RGB 0..1) ----------------
def C(hexs):
    h = hexs.lstrip('#')
    return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], np.float32) / 255.0

PAL = {
    "intro":  dict(top=C("#08071f"), bot=C("#1b1440"), a=C("#9fb4ff"), a2=C("#5d7fe0")),
    "confess":dict(top=C("#0a0a26"), bot=C("#2a1a3e"), a=C("#ffb46b"), a2=C("#ff8f5a")),
    "prism":  dict(top=C("#04121a"), bot=C("#0b2630"), a=C("#38e0c8"), a2=C("#ffc25a")),
    "warm":   dict(top=C("#3a1240"), bot=C("#c2473a"), a=C("#ffd9a0"), a2=C("#ff7b9c")),
    "chorus": dict(top=C("#2b0a2e"), bot=C("#7a1f3d"), a=C("#ffd166"), a2=C("#ff6b9d")),
    "reflect":dict(top=C("#171233"), bot=C("#35204d"), a=C("#c9b8ff"), a2=C("#ffd9a0")),
    "climax": dict(top=C("#16060f"), bot=C("#4a1030"), a=C("#ff8a5a"), a2=C("#ff3d6e")),
    "outro":  dict(top=C("#0a0518"), bot=C("#20102f"), a=C("#ffd9a0"), a2=C("#ffb46b")),
}

# ---------------- 通用工具 ----------------
def lerp(a, b, t):
    t = float(t)
    if isinstance(a, np.ndarray) or isinstance(b, np.ndarray):
        return (1 - t) * np.asarray(a, np.float32) + t * np.asarray(b, np.float32)
    return (1 - t) * a + t * b

def clamp01(x):
    return np.clip(x, 0.0, 1.0)

def ease(t):
    t = clamp01(t)
    return t * t * (3 - 2 * t)

def ease_out(t):
    t = clamp01(t)
    return 1 - (1 - t) ** 3

def ease_in(t):
    t = clamp01(t)
    return t ** 3

def vgrad(c0, c1):
    t = (PY / ASPECT)[:, :, None]
    return c0[None, None, :] * (1 - t) + c1[None, None, :] * t

def hgrad(c0, c1):
    t = PX[:, :, None]
    return c0[None, None, :] * (1 - t) + c1[None, None, :] * t

def radial(cx, cy, r, inner, outer):
    d = np.sqrt((PX - cx) ** 2 + (PY - cy) ** 2) / max(r, 1e-4)
    d = clamp01(d)[:, :, None]
    return inner[None, None, :] * (1 - d) + outer[None, None, :] * d

def glow(cx, cy, r, color, power=1.0, sharp=2.0):
    d = np.sqrt((PX - cx) ** 2 + (PY - cy) ** 2) / max(r, 1e-4)
    d = clamp01(d)
    a = np.clip(1 - d, 0, 1) ** sharp * power
    return a[:, :, None] * color[None, None, :]

def stripe(cx, cy, w, angle_deg, length, color, power=1.0):
    """斜向光带(light leak)"""
    ang = math.radians(angle_deg)
    u = (PX - cx) * math.cos(ang) + (PY - cy) * math.sin(ang)
    v = -(PX - cx) * math.sin(ang) + (PY - cy) * math.cos(ang)
    a = np.exp(-(v / w) ** 2) * np.clip(1 - np.abs(u) / length, 0, 1)
    return a[:, :, None] * color[None, None, :] * power

# 预生成柔和圆形sprite(用于粒子/bokeh/光点)
def make_dot(r):
    s = int(r) * 2 + 1
    y, x = np.mgrid[0:s, 0:s].astype(np.float32)
    d = np.sqrt((x - r) ** 2 + (y - r) ** 2) / r
    d = np.clip(d, 0, 1)
    return (1 - d) ** 2

DOTS = {r: make_dot(r) for r in (2, 4, 7, 12, 20, 32)}

def make_streak(w, h):
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    gx = np.exp(-((x - w / 2) / (w / 3)) ** 2)
    gy = np.exp(-((y - h / 2) / (h / 2.2)) ** 2)
    return (gx * gy).astype(np.float32)

STREAK = make_streak(5, 44)

def stamp(canvas, sprite, cx, cy, color, alpha=1.0):
    sh, sw = sprite.shape[0], sprite.shape[1]
    x0 = int(round(cx * W - sw / 2)); y0 = int(round(cy * W - sh / 2))
    ox0 = max(0, -x0); oy0 = max(0, -y0)
    ox1 = min(sw, W - x0); oy1 = min(sh, H - y0)
    if ox1 <= ox0 or oy1 <= oy0:
        return
    cxx0 = max(0, x0); cyy0 = max(0, y0)
    sp = sprite[oy0:oy1, ox0:ox1] * alpha
    canvas[cyy0:cyy0 + (oy1 - oy0), cxx0:cxx0 + (ox1 - ox0)] += sp[:, :, None] * color[None, None, :]

def grain(img, amount):
    n = rng.standard_normal((H, W, 1), dtype=np.float32) * amount
    return img + n

def vignette(img, strength=0.55):
    d = np.sqrt((PX - 0.5) ** 2 + ((PY - ASPECT / 2) / ASPECT) ** 2)
    d = d / np.sqrt(0.5 ** 2 + 0.5 ** 2)
    m = 1 - strength * clamp01(d) ** 2.2
    return img * m[:, :, None]

def chroma(img, shift):
    s = int(shift)
    if s <= 0:
        return img
    out = img.copy()
    out[:, :-s, 0] = img[:, s:, 0]
    out[:, s:, 2] = img[:, :-s, 2]
    return out

def to_uint8(img):
    return np.clip(img, 0, 1) * 255.0

# ---------------- 粒子系统 ----------------
NP = 220
PX0 = rng.uniform(0, 1, NP).astype(np.float32)
PY0 = rng.uniform(0, ASPECT, NP).astype(np.float32)
PSZ = rng.choice([2, 4, 7, 12], NP, p=[0.45, 0.3, 0.18, 0.07]).astype(int)
PBR = rng.uniform(0.25, 1.0, NP).astype(np.float32)
PPH = rng.uniform(0, 2 * math.pi, NP).astype(np.float32)
PVX = rng.uniform(-0.02, 0.02, NP).astype(np.float32)
PVY = rng.uniform(-0.05, 0.03, NP).astype(np.float32)

def draw_particles(canvas, t, color, rise=0.015, speed=1.0, sway=0.006, alpha=1.0):
    for i in range(NP):
        x = (PX0[i] + PVX[i] * t * speed) % 1.0
        y = (PY0[i] + (PVY[i] - rise) * t * speed) % ASPECT
        x = x + sway * math.sin(t * 1.3 + PPH[i])
        tw = 0.6 + 0.4 * math.sin(t * 2.0 + PPH[i])
        stamp(canvas, DOTS[PSZ[i]], x, y, color, alpha * PBR[i] * tw)

RAIN_N = 90
RX = rng.uniform(0, 1, RAIN_N).astype(np.float32)
RY = rng.uniform(0, ASPECT, RAIN_N).astype(np.float32)
RSP = rng.uniform(0.35, 1.0, RAIN_N).astype(np.float32)

def draw_rain(canvas, t, color, alpha=0.5, speed=0.9):
    for i in range(RAIN_N):
        y = (RY[i] + t * speed) % ASPECT
        x = RX[i] + 0.01 * math.sin(t * 3.0 + i)
        stamp(canvas, STREAK, x, y, color, alpha * RSP[i])

# ---------------- 字体 ----------------
FONT_MAIN = ImageFont.truetype("/System/Library/Fonts/Hiragino Sans GB.ttc", 52, index=0)
FONT_BIG = ImageFont.truetype("/System/Library/Fonts/Hiragino Sans GB.ttc", 96, index=0)
FONT_SMALL = ImageFont.truetype("/System/Library/Fonts/Hiragino Sans GB.ttc", 30, index=0)

# ---------------- 歌词 (任然《疑心病》节选, ASR整理) ----------------
LYRICS = [
    (0.00, 4.16, "不要等我分手"),
    (6.08, 9.76, "你终于说出口　你对我感情也很重"),
    (9.76, 13.60, "感谢你让我确定　这份爱比永远更久"),
    (13.60, 17.52, "不让你等太久　不会让你难受"),
    (17.52, 24.80, "你终于说出口　你对我感情也很重"),
    (24.80, 28.48, "不会因为时间　而让爱有所变动"),
    (28.48, 33.52, "让你爱上我　要多久"),
]

# ---------------- 场景时间轴 ----------------
SCENES = [
    ("intro",   0.00, 6.08),
    ("confess", 6.08, 9.76),
    ("prism",   9.76, 13.60),
    ("warm",    13.60, 17.52),
    ("chorus",  17.52, 24.80),
    ("reflect", 24.80, 28.48),
    ("climax",  28.48, 33.52),
    ("outro",   33.52, 37.64),
]

TRANSITIONS = [
    ("blur",    6.08),  # intro->confess
    ("glitch",  9.76),  # confess->prism
    ("radial",  13.60), # prism->warm
    ("zoom",    17.52), # warm->chorus
    ("cross",   24.80), # chorus->reflect
    ("slide",   28.48), # reflect->climax
    ("dip",     33.52), # climax->outro
]
TD = 0.6  # 转场时长(秒)

# ---------------- 场景渲染 ----------------
def scene_intro(u, t):
    c = PAL["intro"]
    img = vgrad(c["top"], c["bot"])
    # 冷色氛围光
    img += glow(0.5, ASPECT * 0.42, 0.9, c["a"], 0.12, 2.5)
    # 孤独的核心光球, 缓慢呼吸
    r = 0.10 + 0.012 * math.sin(t * 1.1)
    img += glow(0.5, ASPECT * 0.46, r, c["a"], 0.75, 2.0)
    img += glow(0.5, ASPECT * 0.46, r * 0.45, C("#e8edff"), 0.9, 2.5)
    # 雨
    draw_rain(img, t, c["a"], 0.32)
    # 冷色bokeh
    draw_particles(img, t * 0.6, c["a2"], rise=0.002, speed=0.4, sway=0.004, alpha=0.35)
    return img

def scene_confess(u, t):
    c = PAL["confess"]
    img = vgrad(c["top"], c["bot"])
    # 地平线暖光升起
    img += glow(0.5, ASPECT * 0.78, 1.3, c["a"], 0.28 * ease(u), 2.0)
    # 两个光点逐渐靠近
    d = 0.32 * (1 - ease(u))
    x1, x2 = 0.5 - d / 2, 0.5 + d / 2
    y = ASPECT * 0.42
    img += glow(x1, y, 0.055, c["a"], 0.9 * (0.5 + 0.5 * ease(u)), 2.2)
    img += glow(x2, y, 0.055, c["a2"], 0.9 * (0.5 + 0.5 * ease(u)), 2.2)
    img += glow(x1, y, 0.022, C("#fff2dd"), 1.0, 3.0)
    img += glow(x2, y, 0.022, C("#ffe3c4"), 1.0, 3.0)
    # 上升火星
    draw_particles(img, t, c["a"], rise=0.03, speed=0.8, alpha=0.5 * ease(u))
    return img

def scene_prism(u, t):
    c = PAL["prism"]
    img = vgrad(c["top"], c["bot"])
    # 分光: 冷暖双光从两侧打入中心
    img += glow(0.28, ASPECT * 0.4, 0.8, c["a"], 0.5, 2.0)
    img += glow(0.72, ASPECT * 0.4, 0.8, c["a2"], 0.5, 2.0)
    # 中心棱镜(三角形亮区) + 光谱条纹
    cy = ASPECT * 0.4
    for k, col in enumerate([C("#ff6b6b"), C("#ffc25a"), C("#7dff9a"), C("#38e0c8"), C("#7aa2ff"), C("#c48bff")]):
        ang = -60 + k * 24
        img += stripe(0.5, cy, 0.012 + 0.002 * k, ang, 0.5, col, 0.5 + 0.4 * math.sin(t * 2 + k))
    img += glow(0.5, cy, 0.09, C("#eaffff"), 0.8, 2.2)
    # 裂纹脉冲
    for j in range(6):
        a = j * math.pi / 3 + u * 0.5
        x = 0.5 + 0.24 * math.cos(a); y = cy + 0.14 * math.sin(a)
        img += glow(x, y, 0.03, c["a"], 0.5 + 0.5 * math.sin(t * 3 + j), 3.0)
    return img

def scene_warm(u, t):
    c = PAL["warm"]
    img = vgrad(c["top"], c["bot"])
    # 金色时刻
    img += glow(0.5, ASPECT * 0.7, 1.4, c["a"], 0.35, 2.0)
    # 两光点融合成心形光斑(两个椭圆叠加)
    y = ASPECT * 0.38
    img += glow(0.46, y, 0.09, c["a2"], 0.95, 2.2)
    img += glow(0.54, y, 0.09, c["a2"], 0.95, 2.2)
    img += glow(0.50, y - 0.045, 0.10, c["a2"], 0.7, 2.2)
    img += glow(0.50, y, 0.04, C("#fff6e8"), 1.0, 3.0)
    # 飘落花瓣/尘
    draw_particles(img, t * 1.2, c["a"], rise=0.012, speed=0.6, sway=0.01, alpha=0.6)
    return img

def scene_chorus(u, t):
    c = PAL["chorus"]
    img = vgrad(c["top"], c["bot"])
    # 中央绽放
    r = 0.12 + 0.06 * math.sin(t * 2.5)
    img += glow(0.5, ASPECT * 0.4, 0.85, c["a2"], 0.30, 2.0)   # 大范围氛围
    img += glow(0.5, ASPECT * 0.4, r, c["a"], 1.30, 1.6)
    img += glow(0.5, ASPECT * 0.4, r * 0.5, c["a2"], 1.30, 2.0)
    img += glow(0.5, ASPECT * 0.4, r * 0.22, C("#fffbe8"), 1.20, 3.0)
    # 爆炸粒子(向外)
    for i in range(NP):
        ph = PPH[i]
        rr = (0.05 + 0.45 * ((t * 0.7 + PX0[i]) % 1.0))
        x = 0.5 + rr * math.cos(ph)
        y = ASPECT * 0.4 + rr * math.sin(ph) * 0.85
        tw = 0.5 + 0.5 * math.sin(t * 3 + ph)
        stamp(img, DOTS[PSZ[i]], x, y, c["a"], 0.7 * PBR[i] * tw)
    # 光泄漏
    img += stripe(0.5, ASPECT * 0.2, 0.05, -28, 1.5, c["a"], 0.25)
    img += stripe(0.5, ASPECT * 0.2, 0.05, 28, 1.5, c["a2"], 0.25)
    return img

def scene_reflect(u, t):
    c = PAL["reflect"]
    img = vgrad(c["top"], c["bot"])
    # 水面线
    wl = ASPECT * 0.5
    img += glow(0.5, wl, 0.9, c["a"], 0.25, 2.0)
    # 光点及其倒影
    y = ASPECT * 0.3
    img += glow(0.5, y, 0.05, c["a2"], 0.8, 2.2)
    img += glow(0.5, wl + (wl - y), 0.05, c["a2"], 0.5, 2.0)
    # 波纹
    for k in range(8):
        yy = wl + 0.03 * k
        img += stripe(0.5, yy, 0.004, 0, 1.4, c["a"], 0.12 + 0.05 * math.sin(t * 2 - k))
    draw_particles(img, t * 0.8, c["a"], rise=0.008, speed=0.5, alpha=0.4)
    return img

def scene_climax(u, t):
    c = PAL["climax"]
    img = vgrad(c["top"], c["bot"])
    # 强烈核心
    img += glow(0.5, ASPECT * 0.45, 0.16 + 0.04 * math.sin(t * 4), c["a"], 1.1, 1.8)
    img += glow(0.5, ASPECT * 0.45, 0.06, C("#fff0e0"), 1.0, 3.0)
    # 上升粒子柱
    for i in range(NP):
        ph = PPH[i]
        rr = 0.03 + 0.22 * ((t * 0.9 + PY0[i] / ASPECT) % 1.0)
        x = 0.5 + rr * math.cos(ph * 3)
        y = ASPECT * 0.45 - rr * 1.1
        stamp(img, DOTS[PSZ[i]], x, y, c["a"], 0.8 * PBR[i])
    img += stripe(0.5, ASPECT * 0.2, 0.06, -40, 1.6, c["a2"], 0.3)
    img += stripe(0.5, ASPECT * 0.2, 0.06, 40, 1.6, c["a"], 0.3)
    return img

def scene_outro(u, t):
    c = PAL["outro"]
    img = vgrad(c["top"], c["bot"])
    fade = 1 - ease_out(u)  # 逐渐收束
    img += glow(0.5, ASPECT * 0.44, 0.05 + 0.02 * math.sin(t * 1.5), c["a"], 0.8 * fade, 2.5)
    img += glow(0.5, ASPECT * 0.44, 0.02, C("#fff6e0"), 1.0 * fade, 3.0)
    draw_particles(img, t * 0.5, c["a2"], rise=0.005, speed=0.3, alpha=0.3 * fade)
    return img

SCENE_FN = {
    "intro": scene_intro, "confess": scene_confess, "prism": scene_prism,
    "warm": scene_warm, "chorus": scene_chorus, "reflect": scene_reflect,
    "climax": scene_climax, "outro": scene_outro,
}

# ---------------- 转场混合 ----------------
def transition(A, B, p, style):
    p = clamp01(p)
    if style == "cross":
        return lerp(A, B, p)
    if style == "blur":
        if p < 0.5:
            k = ease(p / 0.5)
            Ap = Image.fromarray((np.clip(A, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(float(k * 18)))
            Ap = np.asarray(Ap, np.float32) / 255.0
            return lerp(Ap, B, 0.0)
        else:
            k = ease((p - 0.5) / 0.5)
            Bp = Image.fromarray((np.clip(B, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(float((1 - k) * 18)))
            Bp = np.asarray(Bp, np.float32) / 255.0
            return lerp(A, Bp, 1.0)
    if style == "glitch":
        if p < 0.5:
            return chroma(A, int(20 * ease(p / 0.5)))
        else:
            return chroma(B, int(20 * (1 - ease((p - 0.5) / 0.5))))
    if style == "radial":
        d = np.sqrt((PX - 0.5) ** 2 + (PY - ASPECT * 0.5) ** 2)
        m = (d < p * 1.2).astype(np.float32)[:, :, None]
        return lerp(A * (1 - m) + B * m, B, ease(p))
    if style == "zoom":
        # 简化: 前段放大淡出, 后段闪入
        if p < 0.5:
            k = ease(p / 0.5)
            return lerp(A, C("#ffffff"), k * 0.85) * (1 - 0.3 * k)
        else:
            k = ease((p - 0.5) / 0.5)
            return lerp(C("#ffffff"), B, k) * (0.7 + 0.3 * k)
    if style == "slide":
        # 向上滑入
        shift = int((1 - ease(p)) * H)
        out = A.copy()
        if shift < H:
            out[:H - shift] = B[shift:]
        return lerp(out, B, ease(p))
    if style == "dip":
        if p < 0.5:
            return lerp(A, C("#000000"), ease(p / 0.5))
        else:
            return lerp(C("#000000"), B, ease((p - 0.5) / 0.5))
    return B

# ---------------- 歌词覆盖层 ----------------
def draw_lyrics(img, t, beats):
    # img: float HWC in [0,1]; 返回同一数组(就地绘制到PIL再转回)
    im = Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8), "RGB").convert("RGBA")
    d = ImageDraw.Draw(im, "RGBA")
    cur = None
    for (t0, t1, text) in LYRICS:
        if t0 <= t < t1:
            cur = (t0, t1, text); break
    if cur:
        t0, t1, text = cur
        p = clamp01((t - t0) / (t1 - t0))
        # 字号自适应
        tw = d.textlength(text, font=FONT_MAIN)
        font = FONT_MAIN
        while tw > W * 0.86:
            font = ImageFont.truetype("/System/Library/Fonts/Hiragino Sans GB.ttc", font.size - 2, index=0)
            tw = d.textlength(text, font=font)
        cx = (W - tw) / 2
        cy = H * 0.74
        # 半透明底 + 阴影
        pad = 26
        bb = d.textbbox((cx, cy), text, font=font)
        d.rounded_rectangle([bb[0] - pad, bb[1] - 14, bb[2] + pad, bb[3] + 14], radius=18, fill=(8, 6, 20, 110))
        d.text((cx + 2, cy + 3), text, font=font, fill=(0, 0, 0, 140))  # 阴影
        d.text((cx, cy), text, font=font, fill=(235, 230, 245, 235))     # 未唱
        # 已唱部分(karaoke)高亮
        n = len(text)
        acc = 0.0
        sung = ""
        for ch in text:
            acc += d.textlength(sung + ch, font=font) - d.textlength(sung, font=font)
            sung += ch
            if acc / tw >= p:
                break
        if sung:
            d.text((cx, cy), sung, font=font, fill=(255, 209, 130, 255))
        # 进度下划线
        bar_w = int(tw * p)
        d.rounded_rectangle([cx, bb[3] + 24, cx + bar_w, bb[3] + 28], radius=2, fill=(255, 190, 110, 230))
    # 顶部小标签
    d.text((34, 28), "疑 心 · 原 创 动 画 M V", font=FONT_SMALL, fill=(255, 255, 255, 120))
    # 结尾标题(疑心病)
    if 33.9 <= t <= 37.3:
        a = clamp01(min((t - 33.9) / 0.7, (37.3 - t) / 0.9))
        og = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ogd = ImageDraw.Draw(og)
        title = "疑心病"
        tf = FONT_BIG
        tw = ogd.textlength(title, font=tf)
        tx = (W - tw) / 2; ty = int(H * 0.27)
        ogd.text((tx, ty), title, font=tf, fill=(255, 185, 115, int(150 * a)))
        og = og.filter(ImageFilter.GaussianBlur(9))
        im = Image.alpha_composite(im, og)
        d = ImageDraw.Draw(im)
        d.text((tx + 3, ty + 4), title, font=tf, fill=(0, 0, 0, int(120 * a)))
        d.text((tx, ty), title, font=tf, fill=(255, 242, 225, int(255 * a)))
        sub = "原 创 动 画 M V"
        sw = d.textlength(sub, font=FONT_SMALL)
        d.text(((W - sw) / 2, ty + 128), sub, font=FONT_SMALL, fill=(255, 220, 180, int(210 * a)))
    return np.asarray(im.convert("RGB"), np.float32) / 255.0

# ---------------- 主渲染循环 ----------------
def render_frame(i, beats):
    t = i / FPS
    # 找当前场景
    si = 0
    for k, (name, a, b) in enumerate(SCENES):
        if t >= a:
            si = k
    name, s0, s1 = SCENES[si]
    u = clamp01((t - s0) / (s1 - s0))
    img = SCENE_FN[name](u, t - s0)

    # 转场处理
    for (style, tb) in TRANSITIONS:
        if abs(t - tb) < TD / 2:
            p = (t - (tb - TD / 2)) / TD
            # 前一场景(用其末尾)与当前场景混合
            prev_name, _, _ = SCENES[si - 1] if si > 0 else SCENES[0]
            prev_img = SCENE_FN[prev_name](1.0, tb - s0)
            img = transition(prev_img, img, p, style)
            break

    # 节拍脉冲
    if len(beats) > 0:
        nb = beats[np.searchsorted(beats, t) - 1] if t >= beats[0] else beats[0]
        dt = t - nb
        if 0 <= dt < 0.28:
            pls = (1 - dt / 0.28) ** 2
            img = img * (1 + 0.10 * pls)
            if dt < 0.05:
                img = chroma(img, int(6 * (1 - dt / 0.05)))

    img = draw_lyrics(img, t, beats)
    img = vignette(img, 0.5)
    img = grain(img, 0.012)
    return to_uint8(img)

# ---------------- 主程序 ----------------
if __name__ == "__main__":
    beats = [b for b in json.load(open("beats.json"))["beats"]]
    beats = np.array(beats, np.float32)
    print("总帧数:", N, " 时长:", N / FPS)
    import sys
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    if mode == "preview":
        for ts in [0.5, 2.5, 4.0, 7.0, 10.0, 12.0, 15.0, 20.0, 22.0, 26.0, 30.0, 32.0, 35.0, 37.0]:
            i = int(ts * FPS)
            img = render_frame(i, beats)
            Image.fromarray(img.astype(np.uint8), "RGB").save(f"preview_{ts:05.1f}.png")
            print("preview", ts)
    else:
        for i in range(N):
            img = render_frame(i, beats)
            Image.fromarray(img.astype(np.uint8), "RGB").save(f"{OUT_DIR}/f_{i:05d}.jpg", quality=92)
            if i % 200 == 0:
                print("rendered", i, "/", N, flush=True)
        print("done")
