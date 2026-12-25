// Đọc to bằng giọng tiếng Việt, chậm hơn bình thường một chút cho người lớn tuổi.
// - Chọn giọng tiếng Việt có sẵn trên máy (ưu tiên giọng chất lượng cao). Máy không có giọng tiếng Việt
//   thì vẫn đọc theo vi-VN (máy tự chọn) và hasVietnameseVoice() trả false để app nhắc cài giọng.
// - Đổi chữ trước khi đọc (giờ, ngày, mg, BV...) bằng toSpeech().
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
import { toSpeech } from '../domain/spoken';

let voice: string | undefined;
let checked: Promise<string | undefined> | undefined;

function pickVoice(): Promise<string | undefined> {
  if (!checked) {
    checked = Speech.getAvailableVoicesAsync()
      .then((vs) => {
        const vi = vs.filter((v) => v.language.replace('_', '-').toLowerCase().startsWith('vi'));
        voice = (vi.find((v) => v.quality === Speech.VoiceQuality.Enhanced) ?? vi[0])?.identifier;
        return voice;
      })
      .catch(() => undefined);
  }
  return checked;
}
void pickVoice();

/** Máy có giọng đọc tiếng Việt không (để nhắc cài thêm giọng khi chưa có). */
export async function hasVietnameseVoice(): Promise<boolean> {
  if (Platform.OS === 'web') return true;
  return !!(await pickVoice());
}

export function stopSpeaking() {
  Speech.stop();
}

/** Tốc độ đọc: 'slow' chậm (mặc định cho bố mẹ), 'normal' vừa. */
let pace: 'slow' | 'normal' = 'slow';
export function setSpeechPace(p: 'slow' | 'normal') {
  pace = p;
}

export function speak(text: string, opts: { onDone?: () => void } = {}) {
  Speech.stop();
  // Một tốc độ chung cho mọi máy (1 = bình thường). Chưa thử trên máy thật để chỉnh riêng từng loại.
  const rate = pace === 'slow' ? 0.8 : 0.95;
  Speech.speak(toSpeech(text), {
    language: 'vi-VN',
    voice,
    rate,
    pitch: 1,
    onDone: opts.onDone,
    onStopped: opts.onDone,
    onError: opts.onDone,
  });
}
