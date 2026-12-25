"""短片配樂：全部用 numpy 合成的原創音樂，120 BPM、C 大調，拍點對齊 film.js 的動作。用法：python3 score.py <輸出.wav>"""
import sys, wave
import numpy as np

SR, LENGTH, BEAT = 44100, 60, .5
mix = np.zeros((SR * (LENGTH + 3), 2))
rng = np.random.default_rng(7)
hz = lambda midi: 440 * 2 ** ((midi - 69) / 12)

def add(sound, at, gain=1., pan=0.):
    i = int(at * SR)
    sound = sound[:len(mix) - i]
    mix[i:i + len(sound), 0] += sound * gain * np.sqrt((1 - pan) / 2)
    mix[i:i + len(sound), 1] += sound * gain * np.sqrt((1 + pan) / 2)

def span(sec): return np.arange(int(sec * SR)) / SR

def mallet(midi, sec=.9):  # 木琴
    t, f = span(sec), hz(midi)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 6) + .35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 22)) * np.minimum(1, t * 400)

def bass(midi, sec=.42):
    t, f = span(sec), hz(midi)
    return np.tanh(1.6 * (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t))) * np.exp(-t * 4) * np.minimum(1, t * 200) * np.minimum(1, (sec - t) * 60)

def pad(notes, sec):
    t = span(sec); out = np.zeros_like(t)
    for m in notes:
        for d in (-.04, .05): out += np.sin(2 * np.pi * hz(m + d) * t) + .25 * np.sin(4 * np.pi * hz(m + d) * t)
    return out * np.minimum(1, t / .4) * np.minimum(1, (sec - t) / .4) / len(notes)

def kick():
    t = span(.3); return np.sin(2 * np.pi * (48 * t + 9 * (1 - np.exp(-t * 32)))) * np.exp(-t * 13)
def noise(sec, decay):
    t = span(sec); n = rng.normal(size=len(t)); return np.diff(n, prepend=0) * np.exp(-t * decay)
def clap(): return sum(np.pad(noise(.16, 34), (int(d * SR), int((.03 - d) * SR)))[:int(.18 * SR)] for d in (0, .012, .025)) * .5
def pop(up=0):  # 物品落地
    t = span(.2); return np.sin(2 * np.pi * np.cumsum(230 * 2 ** (up / 12) * (1 + 1.4 * np.exp(-t * 45))) / SR) * np.exp(-t * 20)
def whoosh():
    t = span(.45); n = np.convolve(rng.normal(size=len(t)), np.ones(9) / 9, 'same'); return n * np.sin(np.pi * t / .45) ** 2

CHORDS = [(41, [57, 60, 64, 67]), (43, [59, 62, 67, 71]), (40, [55, 59, 64, 67]), (45, [57, 60, 64, 71])]
MELODY = [72, None, None, 76, None, 79, None, None, 77, None, None, 76, None, 74, None, None]
for bar in range(30):  # 每小節 2 秒
    start, (root, chord) = bar * 2, CHORDS[bar % 4]
    quiet = start < 10 or 40 <= start < 46
    if bar == 29: root, chord = 41, [57, 60, 65, 72]
    add(pad(chord, 2.4), start, .075)
    if bar == 29: break
    for n in range(8):                                   # 流動的琶音
        add(mallet(chord[[0, 2, 1, 3, 2, 1, 3, 2][n]] + (12 if n % 4 == 3 else 0), .7), start + n * .25, .05 if quiet else .085, (-1) ** n * .4)
    if quiet:
        add(bass(root, 1.2), start, .16); continue
    for beat in range(4):
        at = start + beat * BEAT
        if beat % 2 == 0: add(kick(), at, .42)
        else: add(clap(), at, .055, .1)
        add(noise(.06, 80), at + .25, .035, -.25)
        add(bass(root if beat < 3 else root + 7), at, .18)
    for n in range(8):
        note = MELODY[(bar % 2) * 8 + n]
        if note and start >= 16: add(mallet(note, 1.3), start + n * .25, .16, -.15)
        if note and start >= 52: add(mallet(note + 12, .6), start + n * .25, .05, .3)

for cut in (5, 10, 16, 24, 32, 40, 46, 52, 55): add(whoosh(), cut - .12, .16)
for n, at in enumerate((1, 1.75, 2.5)): add(pop(n * 3), at, .3, (n - 1) * .4)          # 別人說的話
for n in range(14): add(noise(.03, 160), 7 + n * .16, .12, .2)                         # 打字
for n in range(21): add(mallet([72, 76, 79, 83, 84][n % 5] + 12 * (n // 10) - 12, .5), 11 + n * .07, .09, (n % 5 - 2) * .3)  # 點聚成手
for at in (18, 20, 22): add(pop(5), at, .32); add(mallet(84), at, .13)                  # 錄三次
for n, m in enumerate((65, 69, 72, 77)): add(mallet(m, 1.6), 28 + n * .05, .2)          # 開口說話
for n in range(4): add(pop(n * 2 + 2), 33 + n * 1.75, .3, (n - 1.5) * .3)               # 四個手勢
for n, m in enumerate((64, 63)): add(mallet(m, 1.2), 41 + n * .25, .22)                 # 沒看懂
for n, m in enumerate((69, 72, 76, 77, 84)): add(mallet(m, 1.8), 57 + n * .07, .2)

wet = mix.copy()                                                                # 簡單的空間感
for d, g in ((.031, .2), (.047, .16), (.073, .12), (.113, .08)): k = int(d * SR); wet[k:] += mix[:-k, ::-1] * g
out = wet[:SR * LENGTH]
fade = int(1.2 * SR); out[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
out = np.tanh(out / np.percentile(np.abs(out), 99.9) * .95) * .82
with wave.open(sys.argv[1], "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out * 32767).astype("<i2").tobytes())
