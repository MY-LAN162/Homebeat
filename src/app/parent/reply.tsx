// Máy bố mẹ: nhắn các con bằng một câu có sẵn (không phải gõ chữ).
import { useState } from 'react';
import { View } from 'react-native';
import { QuickReplies } from '../../components/ParentInbox';
import { Back, Btn, H1, Screen, T } from '../../components/ui';
import { goBack } from '../../services/nav';
import { useCurrentMember, useStore } from '../../state/store';
import { colors } from '../../theme';

export default function ParentReply() {
  const m = useCurrentMember();
  const { replyToChildren } = useStore();
  const [sent, setSent] = useState<string>();
  if (!m) return null;
  const kids = m.self.toLowerCase();
  if (sent) {
    return (
      <Screen bg={colors.greenSoft}>
        <T size={64} weight="700" color={colors.green} style={{ textAlign: 'center', lineHeight: 72 }}>✓</T>
        <H1 color={colors.greenDark}>Đã nhắn các {kids}</H1>
        <T size={22} color={colors.greenDark}>“{sent}”</T>
        <View style={{ flex: 1 }} />
        <Btn label="Về trang chủ" height={72} size={22} onPress={() => goBack('/parent')} />
      </Screen>
    );
  }
  return (
    <Screen>
      <Back onPress={() => goBack('/parent')} />
      <H1>Nhắn các {kids}</H1>
      <T size={19} color={colors.muted}>Bấm một câu, máy gửi ngay cho các {kids}.</T>
      <QuickReplies
        m={m}
        onPick={(t) => {
          replyToChildren(m.id, t);
          setSent(t);
        }}
      />
    </Screen>
  );
}
