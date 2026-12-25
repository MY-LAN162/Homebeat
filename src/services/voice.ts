// Lời nhắn bằng giọng nói (con ghi, máy bố mẹ phát to).
// File ghi âm nhỏ (AAC 32 kbit/s, một kênh, tối đa 30 giây ≈ 120 KB) được đổi thành chuỗi "data:audio/..."
// và lưu trong tin nhắn trên Firestore, vì kho file Firebase Storage cần gói trả phí.
import { AudioQuality, IOSOutputFormat, createAudioPlayer, getRecordingPermissionsAsync, requestRecordingPermissionsAsync, setAudioModeAsync, type AudioPlayer, type RecordingOptions } from 'expo-audio';
import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';
import { explainThenAsk } from './permission';

export const VOICE_MAX_SECONDS = 30;
/** Khớp firestore.rules (messages.audio). */
export const VOICE_MAX_CHARS = 250_000;

export const VOICE_OPTIONS: RecordingOptions = {
  extension: '.m4a',
  sampleRate: 22050,
  numberOfChannels: 1,
  bitRate: 32000,
  android: { outputFormat: 'mpeg4', audioEncoder: 'aac' },
  ios: { outputFormat: IOSOutputFormat.MPEG4AAC, audioQuality: AudioQuality.LOW, linearPCMBitDepth: 16, linearPCMIsBigEndian: false, linearPCMIsFloat: false },
  web: { mimeType: 'audio/webm', bitsPerSecond: 32000 },
};

/** Giải thích rồi xin quyền micro (giống cách xin quyền camera). */
export function askMic(): Promise<boolean> {
  return explainThenAsk({
    what: 'micro',
    why: 'An Tâm dùng micro để ghi lời nhắn bằng giọng của bạn gửi cho bố mẹ. Chỉ người trong gia đình nghe được.',
    get: getRecordingPermissionsAsync,
    request: requestRecordingPermissionsAsync,
  });
}

/** Đổi file ghi âm thành "data:audio/...;base64,...". */
export async function recordingToDataUri(uri: string): Promise<string> {
  if (Platform.OS === 'web') {
    const blob = await (await fetch(uri)).blob();
    return await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
  }
  const b64 = await new File(uri).base64();
  return `data:audio/mp4;base64,${b64}`;
}

let player: AudioPlayer | undefined;
let playingId: string | undefined;

/** Phát lời nhắn (to, kể cả khi iPhone đang để im lặng). */
export async function playVoice(dataUri: string, id: string): Promise<void> {
  // Đang phát đúng lời nhắn này (vd vừa tự phát): bấm lại thì phát lại từ đầu, không tạo trình phát mới.
  if (player && playingId === id) {
    await player.seekTo(0).catch(() => undefined);
    player.play();
    return;
  }
  stopVoice();
  await setAudioModeAsync({ playsInSilentMode: true }).catch(() => undefined);
  let src = dataUri;
  if (Platform.OS !== 'web') {
    // iPhone không phát được thẳng từ chuỗi data: ghi ra file tạm rồi phát.
    const f = new File(Paths.cache, `voice-${id.replace(/[^a-zA-Z0-9_-]/g, '')}.m4a`);
    if (!f.exists) f.write(dataUri.slice(dataUri.indexOf(',') + 1), { encoding: 'base64' });
    src = f.uri;
  }
  player = createAudioPlayer({ uri: src });
  playingId = id;
  player.volume = 1;
  player.play();
}

export function stopVoice() {
  try {
    player?.pause();
    player?.remove();
  } catch {
    /* đã dừng */
  }
  player = undefined;
  playingId = undefined;
}
