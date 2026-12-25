# Tạo âm báo SOS (assets/sounds/sos.wav) hoàn toàn bằng công thức, không lấy từ nguồn nào khác,
# nên không vướng bản quyền. Hai nốt cao - thấp lặp lại (dễ nhận ra, khác chuông thường), có lên / xuống
# âm lượng mềm để không chói. 22050 Hz, mono, 16 bit, khoảng 6,5 giây.
# Chạy: python3 scripts/make-sos-sound.py
import math, struct, wave

RATE = 22050
NOTES = [(988, 0.32), (0, 0.06), (740, 0.32), (0, 0.18)]  # Si5 - Fa#5, rồi nghỉ
REPEAT = 7
VOLUME = 0.55

def tone(freq, dur):
    n = int(RATE * dur)
    out = []
    for i in range(n):
        if freq == 0:
            out.append(0.0)
            continue
        t = i / RATE
        # Lên / xuống mềm 15 ms để không nghe tiếng "tách".
        env = min(1.0, i / (0.015 * RATE), (n - i) / (0.015 * RATE))
        # Nốt chính + một chút họa âm bậc 2 cho tiếng ấm, dễ nghe qua loa điện thoại nhỏ.
        s = math.sin(2 * math.pi * freq * t) + 0.25 * math.sin(4 * math.pi * freq * t)
        out.append(s / 1.25 * env)
    return out

samples = []
for _ in range(REPEAT):
    for f, d in NOTES:
        samples += tone(f, d)

with wave.open('assets/sounds/sos.wav', 'wb') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(RATE)
    w.writeframes(b''.join(struct.pack('<h', int(max(-1, min(1, s * VOLUME)) * 32767)) for s in samples))
print('Đã tạo assets/sounds/sos.wav', round(len(samples) / RATE, 2), 'giây')
