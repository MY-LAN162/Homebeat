// Điều khoản sử dụng (mở từ màn hình xin đồng ý và từ Cài đặt).
import { View } from 'react-native';
import { Back, Card, H1, Screen, T } from '../components/ui';
import { CONTACT, OPERATOR } from '../domain/privacy';
import { termsSections, TERMS_UPDATED } from '../domain/terms';

const TERMS_SECTIONS = termsSections({ OPERATOR, CONTACT });
import { goBack } from '../services/nav';
import { colors } from '../theme';

export default function Terms() {
  return (
    <Screen>
      <Back onPress={() => goBack('/')} />
      <H1 size={24}>Điều khoản sử dụng</H1>
      <T size={13} color={colors.muted}>Cập nhật {TERMS_UPDATED}</T>
      {TERMS_SECTIONS.map((s) => (
        <Card key={s.title} style={{ gap: 6 }}>
          <T size={16} weight="700">{s.title}</T>
          <View style={{ gap: 4 }}>
            {s.items.map((it) => (
              <T key={it} size={15}>• {it}</T>
            ))}
          </View>
        </Card>
      ))}
    </Screen>
  );
}
