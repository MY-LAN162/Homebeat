import { router } from 'expo-router';
import { goBack } from '../../services/nav';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Back, Btn, Chip, H1, Screen, SpeakButton, T } from '../../components/ui';
import { URGENT_SYMPTOMS } from '../../domain/pushRules';
import { call as dial } from '../../services/phone';
import type { Mood } from '../../domain/types';
import { useCurrentMember, useStore } from '../../state/store';
import { colors } from '../../theme';

const MOODS: { id: Mood; label: string; fg: string; border: string; soft: string }[] = [
  { id: 'good', label: 'Khỏe', fg: colors.greenDark, border: colors.green, soft: colors.greenSoft },
  { id: 'tired', label: 'Hơi mệt', fg: colors.amberDark, border: colors.amber, soft: colors.amberSoft },
  { id: 'unwell', label: 'Không khỏe', fg: '#9B1C12', border: colors.red, soft: colors.redSoft },
];
const SYMPTOMS = ['Đau đầu', 'Chóng mặt', 'Mất ngủ', 'Đau ngực', 'Khó thở', 'Ăn không ngon'];

export default function ParentCheckin() {
  const { checkin, data } = useStore();
  const m = useCurrentMember();
  const [mood, setMood] = useState<Mood>();
  const [sym, setSym] = useState<string[]>([]);
  const [urgent, setUrgent] = useState(false);
  if (!m) return null;
  const first = [...data.caregivers].sort((a, b) => a.order - b.order).find((c) => c.phone);
  if (urgent) {
    return (
      <Screen bg={colors.redSoft}>
        <H1 size={30} color="#9B1C12">Đã báo gấp cho các {m.self.toLowerCase()}</H1>
        <T size={21} style={{ lineHeight: 30 }}>
          Đau ngực, khó thở có thể nguy hiểm. Nếu đau nhiều, khó thở nhiều, {m.call.toLowerCase()} gọi 115 ngay, ngồi nghỉ, đừng tự đi lại một mình.
        </T>
        <SpeakButton text={`Đau ngực, khó thở có thể nguy hiểm. Nếu đau nhiều, ${m.call.toLowerCase()} gọi 115 ngay.`} />
        <View style={{ flex: 1 }} />
        <Btn variant="danger" label="Gọi 115 (cấp cứu)" height={80} size={24} onPress={() => void dial('115')} />
        {first && <Btn variant="blue" label={`Gọi ${first.name}`} height={72} size={22} onPress={() => void dial(first.phone)} />}
        <Btn variant="ghost" label="Về trang chủ" height={60} size={19} onPress={() => goBack('/parent')} />
      </Screen>
    );
  }
  const call = m.call.toLowerCase();
  const toggle = (s: string) => setSym((x) => (x.includes(s) ? x.filter((y) => y !== s) : [...x, s]));

  return (
    <Screen>
      <Back onPress={() => goBack('/parent')} />
      <H1>Hôm nay {call} thấy trong người thế nào?</H1>
      <View style={{ gap: 10 }}>
        {MOODS.map((o) => {
          const on = mood === o.id;
          return (
            <Pressable
              key={o.id}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => setMood(o.id)}
              style={{
                height: 72,
                borderRadius: 18,
                borderWidth: on ? 3 : 2,
                borderColor: on ? o.border : colors.chipLine,
                backgroundColor: on ? o.soft : colors.white,
                justifyContent: 'center',
                paddingHorizontal: 18,
              }}
            >
              <T size={22} weight="700" color={o.fg}>{o.label}</T>
            </Pressable>
          );
        })}
      </View>
      <T size={19} weight="700">{m.call} có thấy khó chịu chỗ nào không?</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {SYMPTOMS.map((s) => (
          <Chip key={s} label={s} size={17} on={sym.includes(s)} onPress={() => toggle(s)} />
        ))}
      </View>
      <Btn variant="ghost" label="🩺 Ghi huyết áp" onPress={() => router.push('/parent/bp')} />
      {!mood && <T size={16} color={colors.muted} style={{ textAlign: 'center' }}>Chọn một ô ở trên rồi bấm gửi.</T>}
      <View style={{ flex: 1 }} />
      <Btn
        label={`Gửi cho các ${m.self.toLowerCase()}`}
        height={72}
        size={22}
        disabled={!mood}
        onPress={() => {
          if (!mood) return;
          checkin(m.id, mood, sym);
          if (sym.some((x) => URGENT_SYMPTOMS.includes(x))) setUrgent(true);
          else goBack('/parent');
        }}
      />
    </Screen>
  );
}
