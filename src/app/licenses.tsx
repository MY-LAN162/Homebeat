// Giấy phép mã nguồn mở của các thư viện trong app (ghi công tác giả theo yêu cầu của giấy phép MIT, Apache, BSD...).
import { FlatList, View } from 'react-native';
import { Back, H1, T } from '../components/ui';
import LICENSES from '../domain/licenses.json';
import { goBack } from '../services/nav';
import { colors } from '../theme';

const list = LICENSES as { n: string; v: string; l: string }[];

export default function Licenses() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={list}
        keyExtractor={(x) => `${x.n}@${x.v}`}
        contentContainerStyle={{ padding: 20, paddingTop: 48, gap: 4 }}
        ListHeaderComponent={
          <View style={{ gap: 8, marginBottom: 12 }}>
            <Back onPress={() => goBack('/')} />
            <H1 size={24}>Giấy phép mã nguồn mở</H1>
            <T size={14} color={colors.muted}>
              An Tâm dùng {list.length} thư viện mã nguồn mở. Cảm ơn các tác giả. Nội dung đầy đủ của từng giấy phép có trong mã nguồn của thư viện đó.
            </T>
          </View>
        }
        renderItem={({ item }) => (
          <T size={13}>
            {item.n} {item.v} · <T size={13} color={colors.muted}>{item.l}</T>
          </T>
        )}
      />
    </View>
  );
}
