import numpy as np, wave, json

w = wave.open('bgm.wav','rb')
sr = w.getframerate(); n = w.getnframes()
raw = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32)/32768.0
print("sr", sr, "samples", n, "dur", n/sr)

nfft = 1024; hop = 512
win = np.hanning(nfft)
frames = []
for i in range(0, len(raw)-nfft, hop):
    seg = raw[i:i+nfft]*win
    frames.append(np.abs(np.fft.rfft(seg)))
S = np.array(frames)
print("spectrogram", S.shape)

# spectral flux
flux = np.maximum(S[1:] - S[:-1], 0.0).sum(axis=1)
flux = flux / (flux.max()+1e-9)
k = np.ones(7)/7
flux_s = np.convolve(flux, k, 'same')
times = (np.arange(len(flux_s))*hop)/sr

# adaptive peak pick
thr = max(0.15*flux_s.max(), np.percentile(flux_s, 75))
peaks = []
for t in range(1, len(flux_s)-1):
    if flux_s[t] > flux_s[t-1] and flux_s[t] >= flux_s[t+1] and flux_s[t] > thr:
        peaks.append(t)
beat_times = []
for p in peaks:
    bt = p*hop/sr
    if not beat_times or bt - beat_times[-1] > 0.22:
        beat_times.append(bt)
print("num beats", len(beat_times))
print("beats:", [round(b,2) for b in beat_times])

# BPM estimate
iois = np.diff(beat_times)
if len(iois)>2:
    med = np.median(iois)
    print("median IOI %.3f -> BPM %.1f" % (med, 60/med))

# also overall energy envelope (for swell detection)
env = np.convolve(np.abs(raw), np.ones(hop*2)/ (hop*2), 'same')
# save
out = {"sr":sr, "beats":[round(float(b),3) for b in beat_times]}
json.dump(out, open('beats.json','w'))
print("saved beats.json")
