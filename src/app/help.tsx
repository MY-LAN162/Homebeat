// Hỗ trợ: gọi / Zalo nhóm An Tâm (khi đã có số), gửi góp ý, câu hỏi thường gặp.
// Dùng chung cho máy con và máy bố mẹ (máy bố mẹ: chữ to hơn, có nút đọc to).
import * as Linking from 'expo-linking';
import { useContext, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Back, Btn, Card, H1, Screen, SpeakButton, T, TextScale } from '../components/ui';
import { faqFor, FEEDBACK_MAX, feedbackValid, SUPPORT_PHONE, SUPPORT_ZALO, zaloLink } from '../domain/support';
import { goBack } from '../services/nav';
import { call } from '../services/phone';
import { useStore } from '../state/store';
import { colors } from '../theme';

export default function Help() {
  const { data, sendFeedback } = useStore();
  const k = useContext(TextScale);
  const parent = data.role === 'parent';
  const faq = faqFor(parent ? 'parent' : 'child');
  const [open, setOpen] = useState<number>();
  const [text, setText] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'offline' | 'error'>('idle');
  const zalo = SUPPORT_ZALO ? zaloLink(SUPPORT_ZALO) : undefined;
  const q = parent ? 20 : 16;
  const a = parent ? 19 : 15;

  const send = async () => {
    setState('busy');
    try {
      const r = await sendFeedback(text);
      setState(r);
      if (r === 'sent') setText('');
    } catch {
      setState('error');
    }
  };

  return (
    <Screen>
      <Back onPress={() => goBack(parent ? '/parent' : '/child/settings')} />
      <H1 size={parent ? 28 : 24}>Hỗ trợ</H1>

      <Card style={{ gap: 10 }}>
        <T size={q} weight="700">Cần người giúp?</T>
        {SUPPORT_PHONE || zalo ? (
          <>
            {!!SUPPORT_PHONE && (
              <Btn label={`📞 Gọi hỗ trợ ${SUPPORT_PHONE}`} height={parent ? 64 : 50} size={parent ? 21 : 16} onPress={() => call(SUPPORT_PHONE)} />
            )}
            {!!zalo && (
              <Btn variant="secondary" label="💬 Nhắn Zalo hỗ trợ" height={parent ? 64 : 50} size={parent ? 21 : 16} onPress={() => Linking.openURL(zalo)} />
            )}
          </>
        ) : (
          <T size={a} color={colors.muted}>
            {parent ? 'Bố mẹ gọi cho con để được giúp. Số hỗ trợ của An Tâm sẽ có ở đây.' : 'Số điện thoại và Zalo hỗ trợ của An Tâm sẽ có ở đây. Trong lúc chờ, bạn gửi góp ý bên dưới.'}
          </T>
        )}
      </Card>

      <Card style={{ gap: 10 }}>
        <T size={q} weight="700">Góp ý cho An Tâm</T>
        <T size={a} color={colors.muted}>App chỗ nào khó dùng, bị lỗi, hay muốn có thêm gì, bạn viết vào đây.</T>
        <TextInput
          maxFontSizeMultiplier={1.3}
          accessibilityLabel="Nội dung góp ý"
          value={text}
          onChangeText={(v) => {
            setText(v);
            if (state !== 'busy') setState('idle');
          }}
          multiline
          maxLength={FEEDBACK_MAX}
          placeholder="Ví dụ: chữ ở màn hình thuốc hơi nhỏ"
          placeholderTextColor={colors.muted}
          style={{
            minHeight: 110,
            borderWidth: 1.5,
            borderColor: colors.chipLine,
            borderRadius: 12,
            padding: 12,
            fontSize: (parent ? 20 : 17) * k,
            color: colors.ink,
            backgroundColor: colors.white,
            textAlignVertical: 'top',
          }}
        />
        <Btn
          label={state === 'busy' ? 'Đang gửi…' : 'Gửi góp ý'}
          height={parent ? 60 : 48}
          size={parent ? 20 : 16}
          disabled={!feedbackValid(text) || state === 'busy'}
          onPress={send}
        />
        {state === 'sent' && <T size={a} color={colors.greenDark}>✓ Đã gửi. Cảm ơn bạn!</T>}
        {state === 'offline' && <T size={a} color={colors.amberDark}>Máy chưa nối máy chủ nên chưa gửi được. Bạn giữ lại nội dung, nối gia đình xong gửi lại nhé.</T>}
        {state === 'error' && <T size={a} color={colors.redDark}>Chưa gửi được, kiểm tra mạng rồi thử lại.</T>}
        <T size={12} color={colors.muted}>Góp ý gửi kèm loại máy và phiên bản app để dễ tìm lỗi, không kèm số đo hay thuốc của gia đình.</T>
      </Card>

      <T size={13} weight="700" color={colors.muted}>CÂU HỎI THƯỜNG GẶP</T>
      {faq.map((f, i) => (
        <Card key={f.q} style={{ gap: 8 }}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: open === i }} onPress={() => setOpen(open === i ? undefined : i)}>
            <T size={q} weight="700">{open === i ? '▾' : '▸'} {f.q}</T>
          </Pressable>
          {open === i && (
            <View style={{ gap: 8 }}>
              <T size={a}>{f.a}</T>
              {parent && <SpeakButton text={`${f.q} ${f.a}`} />}
            </View>
          )}
        </Card>
      ))}
    </Screen>
  );
}
