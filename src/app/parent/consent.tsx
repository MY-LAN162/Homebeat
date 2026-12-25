// Bố mẹ tự đồng ý trên máy của mình trước khi máy gửi thông tin cho các con.
// Thông tin sức khỏe là dữ liệu cá nhân nhạy cảm (Nghị định 13/2023): cần chính người đó đồng ý, rõ ràng.
import { router } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';
import { Btn, Card, H1, Screen, SpeakButton, T } from '../../components/ui';
import { confirm } from '../../services/dialog';
import { speak } from '../../services/speech';
import { useCurrentMember, useStore } from '../../state/store';
import { parentConsentText } from '../../domain/consent';
import { colors } from '../../theme';

export default function ParentConsent() {
  const m = useCurrentMember();
  const { updateMember, leaveFamily } = useStore();
  const call = m?.call ?? 'Bố';
  const kids = m?.self.toLowerCase() ?? 'con';
  const t = parentConsentText(call, kids);
  const spoken = `${t.title} Máy này sẽ gửi cho các ${kids}: ${t.items.join('. ')}. ${t.note}`;
  useEffect(() => {
    speak(spoken);
    // Chỉ đọc một lần khi mở màn hình.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!m) return null;
  return (
    <Screen>
      <H1 size={30}>{t.title}</H1>
      <T size={20}>Máy này sẽ gửi cho các {kids}:</T>
      <Card style={{ gap: 12 }}>
        {t.items.map((s) => (
          <T key={s} size={20} style={{ lineHeight: 28 }}>• {s}</T>
        ))}
      </Card>
      <T size={18} color={colors.muted} style={{ lineHeight: 26 }}>{t.note}</T>
      <SpeakButton text={spoken} label="Đọc lại" />
      <View style={{ flex: 1 }} />
      <Btn
        label={`${call} đồng ý`}
        height={76}
        size={24}
        onPress={() => {
          updateMember(m.id, { consentAt: new Date().toISOString() });
          router.replace('/parent');
        }}
      />
      <Btn
        variant="ghost"
        label={`${call} chưa đồng ý`}
        height={60}
        size={19}
        onPress={async () => {
          const ok = await confirm(
            `${call} chưa muốn chia sẻ?`,
            `Máy này sẽ rời khỏi gia đình và không gửi gì cho các ${kids}. ${call} có thể nhờ các ${kids} giải thích rồi kết nối lại sau.`,
            'Rời gia đình',
          );
          if (!ok) return;
          await leaveFamily().catch(() => undefined);
          router.replace('/');
        }}
      />
    </Screen>
  );
}
