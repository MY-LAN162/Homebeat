// Con ghi lời nhắn bằng giọng nói (tối đa 30 giây) để gửi cho bố mẹ.
// Bấm "Ghi âm" → nói → "Dừng" → nghe thử → "Gửi". Tự dừng khi đủ 30 giây.
import { useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { notify } from '../services/dialog';
import { askMic, playVoice, recordingToDataUri, stopVoice, VOICE_MAX_CHARS, VOICE_MAX_SECONDS, VOICE_OPTIONS } from '../services/voice';
import { colors } from '../theme';
import { Btn, Card, T } from './ui';

export function VoiceRecorder({ onSend, call }: { onSend: (audio: string, seconds: number) => void; call: string }) {
  const rec = useAudioRecorder(VOICE_OPTIONS);
  const st = useAudioRecorderState(rec, 250);
  const [clip, setClip] = useState<{ uri: string; secs: number }>();
  const [busy, setBusy] = useState(false);
  const secs = Math.floor(st.durationMillis / 1000);
  // Đủ 30 giây thì tự dừng.
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const startTimer = (fn: () => void) => {
    timer.current = setTimeout(fn, VOICE_MAX_SECONDS * 1000);
  };

  const stop = async () => {
    clearTimeout(timer.current);
    if (!rec.isRecording) return;
    await rec.stop();
    const uri = rec.uri;
    if (!uri) return;
    try {
      const data = await recordingToDataUri(uri);
      if (data.length > VOICE_MAX_CHARS) {
        notify('Lời nhắn hơi dài', `Ghi ngắn hơn ${VOICE_MAX_SECONDS} giây nhé.`);
        return;
      }
      setClip({ uri: data, secs: Math.max(1, secs) });
    } catch {
      notify('Chưa lưu được lời nhắn', 'Thử ghi lại.');
    }
  };

  useEffect(
    () => () => {
      stopVoice();
      clearTimeout(timer.current);
    },
    [],
  );

  if (clip) {
    return (
      <Card style={{ gap: 8, borderWidth: 2, borderColor: colors.green }}>
        <T size={15} weight="700">🎤 Lời nhắn {clip.secs} giây</T>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
          <Btn variant="secondary" label="▶ Nghe thử" height={44} size={15} onPress={() => void playVoice(clip.uri, `preview-${clip.secs}-${clip.uri.length}`)} />
          <Btn variant="ghost" label="Ghi lại" height={44} size={15} onPress={() => setClip(undefined)} />
        </View>
        <Btn
          label={`Gửi lời nhắn cho ${call}`}
          onPress={() => {
            stopVoice();
            onSend(clip.uri, clip.secs);
            setClip(undefined);
          }}
        />
      </Card>
    );
  }
  return (
    <Card style={{ gap: 8 }}>
      <T size={15} weight="700">Hoặc gửi bằng giọng nói</T>
      <T size={13} color={colors.muted}>
        {call.charAt(0).toUpperCase() + call.slice(1)} nghe giọng của bạn, phát thật to trên máy của {call}. Tối đa {VOICE_MAX_SECONDS} giây.
      </T>
      {st.isRecording ? (
        <Btn variant="danger" label={`■ Dừng ghi (${secs}/${VOICE_MAX_SECONDS} giây)`} onPress={() => void stop()} />
      ) : (
        <Btn
          variant="secondary"
          label="🎤 Ghi âm lời nhắn"
          disabled={busy}
          onPress={async () => {
            setBusy(true);
            try {
              if (!(await askMic())) return;
              await rec.prepareToRecordAsync();
              rec.record();
              startTimer(() => void stop());
            } catch {
              notify('Chưa ghi âm được', 'Máy này chưa cho ghi âm. Bạn có thể nhắn bằng chữ.');
            } finally {
              setBusy(false);
            }
          }}
        />
      )}
    </Card>
  );
}
