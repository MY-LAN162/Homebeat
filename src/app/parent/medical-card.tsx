// Thẻ y tế của bố mẹ: chữ to, đưa cho người cấp cứu / bác sĩ xem khi cần (không cần mạng).
import { Platform, View } from 'react-native';
import { Back, Btn, Card, H1, Screen, SpeakButton, T } from '../../components/ui';
import { displayName } from '../../domain/address';
import { hasHealth, healthLines } from '../../domain/health';
import { goBack } from '../../services/nav';
import { call } from '../../services/phone';
import { useCurrentMember, useStore } from '../../state/store';
import { colors } from '../../theme';

export default function MedicalCard() {
  const m = useCurrentMember();
  const { data, now } = useStore();
  if (!m) return null;
  const lines = healthLines(m, now);
  const meds = data.medications.filter((x) => x.memberId === m.id).map((x) => `${x.name} (${x.times.join(', ')})`);
  const contacts = [...data.caregivers].sort((a, b) => a.order - b.order).filter((c) => c.phone).slice(0, 2);
  return (
    <Screen>
      <Back onPress={() => goBack('/parent')} />
      <View style={{ backgroundColor: colors.white, borderRadius: 22, borderWidth: 4, borderColor: colors.red, padding: 18, gap: 8 }}>
        <T size={18} weight="700" color={colors.red}>THẺ Y TẾ</T>
        <H1 size={30}>{displayName(m)}</H1>
        {hasHealth(m) ? lines.map((l) => <T key={l} size={20} style={{ lineHeight: 28 }}>{l}</T>) : <T size={18} color={colors.muted}>Các {m.self.toLowerCase()} chưa điền hồ sơ sức khỏe.</T>}
        {meds.length > 0 && <T size={19} style={{ lineHeight: 27 }}>Đang uống: {meds.join('; ')}</T>}
        {contacts.map((c) => (
          <T key={c.id} size={19} weight="700">Người nhà: {c.name} · {c.phone}</T>
        ))}
      </View>
      <SpeakButton text={[displayName(m), ...lines].join('. ')} />
      {contacts[0] && <Btn variant="blue" label={`Gọi ${contacts[0].name}`} height={64} size={21} onPress={() => void call(contacts[0].phone)} />}
      <Card style={{ gap: 6 }}>
        <T size={17} weight="700">Để người lạ cũng xem được khi máy đang khóa</T>
        <T size={16} style={{ lineHeight: 23 }}>
          {Platform.OS === 'ios'
            ? 'Mở ứng dụng Sức khỏe › Thẻ y tế (Medical ID), điền dị ứng, nhóm máu, số người nhà và bật "Hiển thị khi khóa". Người cấp cứu xem được ở màn hình khóa › Khẩn cấp.'
            : 'Mở Cài đặt › tìm "Thông tin khẩn cấp" hoặc "Thông tin y tế" (tên mục khác nhau theo hãng máy), điền dị ứng, nhóm máu, số người nhà. Người cấp cứu xem được ở màn hình khóa › Khẩn cấp.'}
        </T>
        <T size={14} color={colors.muted}>Nhờ các {m.self.toLowerCase()} làm giúp nếu khó.</T>
      </Card>
    </Screen>
  );
}
