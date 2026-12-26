# local (tiled) jump scan. Frames are 216 x 380 grey, cut into 6 x 10 tiles; D[i][k] = mean |f(i+1) - f(i)| in tile k.
#  step  : D[i][k] > 12 and D[i][k] > 3 x max(D[i-1][k], D[i+1][k]) + 3  -> one part of the picture changes in a single frame
#          (a part snapping to another state) while the frames either side are calm
#  blip  : frame i differs from both neighbours in tile k (D[i-1], D[i] > 12) but f(i+1) ~ f(i-1) there (< 1/3 of them)
# Flags near a listed hard cut (argument 2, seconds, comma separated) are marked 'cut'.
import sys, subprocess, numpy as np
f = sys.argv[1]; cuts = [float(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 and sys.argv[2] else []
W, H, TX, TY = 216, 380, 6, 10
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
fr = []
while True:
    b = p.stdout.read(W * H)
    if len(b) < W * H: break
    fr.append(np.frombuffer(b, np.uint8).astype(np.float32).reshape(H, W))
n = len(fr)
til = lambda a: a.reshape(TY, H // TY, TX, W // TX).mean((1, 3)).ravel()
D = np.array([til(np.abs(fr[i + 1] - fr[i])) for i in range(n - 1)])
out = []
# step over one or two frames: the change from f(i-1) to f(i+1) in a tile is far above that tile's normal frame-to-frame change
# (median of D over i-7..i+7, leaving out i-1..i+1); catches snaps that take one or two frames
for i in range(1, n - 2):
    s2 = til(np.abs(fr[i + 1] - fr[i - 1])); nb = [j for j in range(i - 7, i + 8) if abs(j - i) > 1 and 0 <= j < n - 1]
    med = np.median(D[nb], 0); r = s2 - (5 * med + 3); k = int(np.argmax(r))
    if s2[k] > 14 and r[k] > 0: out.append((i, 'step', k, s2[k], med[k]))
    m = np.minimum(D[i - 1], D[i]); r2 = m - 3 * s2; k2 = int(np.argmax(r2))
    if m[k2] > 12 and r2[k2] > 0: out.append((i, 'blip', k2, m[k2], s2[k2]))
# merge flags on consecutive frames into one event
ev = []
for o in sorted(out):
    if ev and o[0] - ev[-1][-1][0] <= 2: ev[-1].append(o)
    else: ev.append([o])
out = [max(e, key=lambda o: o[3]) for e in ev]
res = []
for fi, kind, k, a, b in sorted(out):
    t = fi / 30; near = min((abs(t - c) for c in cuts), default=9)
    res.append('frame %5d  t=%7.3f  %s  tile(%d,%d)  D=%5.1f  ref=%5.1f  %s' % (fi, t, kind, k % TX, k // TX, a, b, 'cut' if near < 0.1 else 'CHECK'))
print('frames', n, 'flagged', len(res), 'unexplained', sum(r.endswith('CHECK') for r in res)); print('\n'.join(res))
