"""Nhạc nền tự soạn cho video kể chuyện An Tâm (48 giây, không dùng nhạc của ai, không vướng bản quyền).

Chạy: python3 scripts/make-music.py  ->  web/media/an-tam-nhac.wav
Rồi: node scripts/make-story.mjs (và --doc) sẽ ghép nhạc vào video nếu có file này.

Nhịp 80 (mỗi ô nhịp 3 giây), khớp các cảnh của web/story/story.html:
  0-24s   sáng, trưa: C G Am F (ấm áp)
  24-33s  chiều khó thở: Am Dm E (chùng xuống, hồi hộp)
  33-42s  gọi bố, tối: E F G C (yên lại)
  42-48s  kết: C F C (yên tâm)
"""
import wave
from pathlib import Path

import numpy as np

SR = 44100
BAR = 3.0  # giây
TOTAL = 48.0

NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def freq(name: str, octave: int) -> float:
    n = NOTE[name[0]] + (1 if name.endswith('#') else 0)
    midi = 12 * (octave + 1) + n
    return 440.0 * 2 ** ((midi - 69) / 12)


# Hợp âm: (nốt gốc, các nốt trong hợp âm)
CHORDS = {
    'C': ['C', 'E', 'G'],
    'G': ['G', 'B', 'D'],
    'Am': ['A', 'C', 'E'],
    'F': ['F', 'A', 'C'],
    'Dm': ['D', 'F', 'A'],
    'E': ['E', 'G#', 'B'],
}
PLAN = ['C', 'G', 'Am', 'F', 'C', 'G', 'Am', 'F', 'Am', 'Dm', 'E', 'E', 'F', 'G', 'C', 'F']  # 16 ô nhịp = 48 giây

t_all = np.arange(int(SR * TOTAL)) / SR
out = np.zeros_like(t_all)


def piano(f: float, start: float, dur: float, vel: float) -> None:
    """Tiếng giống đàn piano: vài họa âm, tắt dần."""
    i0 = int(start * SR)
    n = int(min(dur, TOTAL - start) * SR)
    if n <= 0:
        return
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3 * f * t)
    env = np.exp(-t * 2.2) * np.minimum(1, t / 0.008)
    out[i0:i0 + n] += vel * tone * env


def pad(notes: list[float], start: float, dur: float, vel: float) -> None:
    """Nền êm (dây đàn), lên xuống chậm."""
    i0 = int(start * SR)
    n = int(min(dur, TOTAL - start) * SR)
    t = np.arange(n) / SR
    env = np.minimum(1, t / 0.6) * np.minimum(1, (dur - t) / 0.6)
    s = sum(np.sin(2 * np.pi * f * t) + 0.2 * np.sin(2 * np.pi * f * 1.003 * t) for f in notes)
    out[i0:i0 + n] += vel * s * env


for bar, name in enumerate(PLAN):
    start = bar * BAR
    notes = CHORDS[name]
    tense = 8 <= bar <= 11
    # Nốt trầm
    piano(freq(notes[0], 2), start, BAR, 0.22)
    # Nền
    pad([freq(x, 3) for x in notes], start, BAR, 0.035 if not tense else 0.05)
    # Rải hợp âm: 8 nốt mỗi ô nhịp (lúc căng thẳng thì nhanh gấp đôi, nhỏ hơn)
    seq = [notes[0], notes[1], notes[2], notes[1]] * 2
    octs = [4, 4, 4, 5, 4, 4, 4, 5]
    if tense:
        step = BAR / 16
        for k in range(16):
            piano(freq(seq[k % 8], octs[k % 8]), start + k * step, 0.9, 0.07)
    else:
        step = BAR / 8
        for k in range(8):
            piano(freq(seq[k], octs[k]), start + k * step, 1.6, 0.10)
    # Giai điệu nhẹ ở phần tối và kết
    if bar in (12, 13, 14):
        mel = {12: ['A', 'C', 'F'], 13: ['B', 'D', 'G'], 14: ['E', 'G', 'C']}[bar]
        for k, x in enumerate(mel):
            piano(freq(x, 5), start + k * 1.0, 1.8, 0.09)

# Kết: hợp âm C ngân dài
for x in ['C', 'E', 'G']:
    piano(freq(x, 4), 45.0, 3.0, 0.12)

# Tiếng vang nhẹ (vài tiếng dội) cho mềm
for delay, gain in ((0.09, 0.25), (0.19, 0.15), (0.31, 0.08)):
    d = int(delay * SR)
    out[d:] += gain * out[:-d].copy()

# Mở đầu, kết thúc êm; chuẩn hóa âm lượng
fade = np.minimum(1, t_all / 1.5) * np.minimum(1, (TOTAL - t_all) / 2.5)
out *= fade
out = out / np.max(np.abs(out)) * 0.6

dest = Path(__file__).resolve().parent.parent / 'web' / 'media' / 'an-tam-nhac.wav'
with wave.open(str(dest), 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((out * 32767).astype(np.int16).tobytes())
print('nhạc', dest, round(TOTAL), 'giây')
