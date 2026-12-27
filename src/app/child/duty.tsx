// Chia phiên trực giữa anh chị em: mỗi tuần một người nhận cảnh báo "cần chú ý" trước.
import { router } from 'expo-router';
import { View } from 'react-native';
import { Back, Banner, Btn, Card, Chip, H1, Screen, T } from '../../components/ui';
import { addWeeks, dutyCandidates, dutyForWeek, dutyWeeks, thisMonday, weekLabel, withSwap, type DutyPlan } from '../../domain/duty';
import { useStore } from '../../state/store';
import { colors } from '../../theme';

export default function ChildDuty() {
  const { data, now, updateSettings } = useStore();
  const plan = data.settings.duty;
  const people = dutyCandidates(data.caregivers);
  const monday = thisMonday(now, data.settings);
  const current = dutyForWeek(plan, monday);
  const weeks = dutyWeeks(plan, now, data.settings, 6);
  const save = (p: DutyPlan | undefined) => updateSettings({ duty: p });

  // Người mới thêm vào gia đình mà chưa có trong lịch thì thêm vào cuối; người đã xóa thì bỏ.
  const order = plan ? [...plan.order.filter((n) => people.includes(n)), ...people.filter((n) => !plan.order.includes(n))] : people;
  const turnOn = () => save({ order: people, start: monday });
  const move = (i: number, dir: -1 | 1) => {
    if (!plan) return;
    const next = [...order];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    // Giữ nguyên người trực tuần này: đổi thứ tự chỉ áp dụng cho các tuần sau.
    const keep = current ?? next[0];
    const idx = next.indexOf(keep);
    save({ order: next, start: addWeeks(monday, -idx), ...(plan.swaps ? { swaps: plan.swaps } : {}) });
  };

  return (
    <Screen>
      <Back onPress={() => router.back()} />
      <H1 size={26}>Chia phiên trực</H1>
      <T size={15} color={colors.muted}>
        Mỗi tuần một người nhận cảnh báo trễ thuốc, chưa báo ổn, huyết áp cao, không khỏe. Anh chị em khác vẫn thấy trong app, đỡ bị báo
        dồn dập cùng lúc.
      </T>
      <Banner tone="red">
        <T size={15} weight="700">SOS, đau ngực, khó thở luôn báo cho cả nhà</T>
        <T size={14}>Không theo phiên trực. Trễ thuốc, chưa báo ổn quá 30 phút mà vẫn chưa xong thì máy của mọi người cũng tự báo.</T>
      </Banner>

      {people.length < 2 ? (
        <Card>
          <T size={16} weight="700">Cần ít nhất 2 người để chia phiên</T>
          <T size={14} color={colors.muted}>Thêm anh chị em vào mục “Người nhận cảnh báo” trong tab Gia đình, rồi quay lại đây.</T>
          <Btn variant="secondary" label="Mở tab Gia đình" height={50} size={16} onPress={() => router.push('/child/family')} />
        </Card>
      ) : !plan ? (
        <Card>
          <T size={16} weight="700">Chưa chia phiên: cả nhà cùng nhận mọi cảnh báo</T>
          <T size={14} color={colors.muted}>Bật lên thì {people[0]} trực tuần này, sau đó lần lượt: {people.join(' → ')}.</T>
          <Btn label="Bật chia phiên trực" onPress={turnOn} />
        </Card>
      ) : (
        <>
          <Card style={{ backgroundColor: colors.greenSoft }}>
            <T size={14} weight="700" color={colors.muted}>TUẦN NÀY (TỪ THỨ HAI {weekLabel(monday)})</T>
            <T size={22} weight="700">{current} trực</T>
            <T size={14}>{current} bận (vd đi công tác)? Chọn người trực thay, {current} sẽ trực bù vào lượt của người đó:</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {order.map((n) => (
                <Chip key={n} label={n} on={n === current} onPress={() => save(withSwap({ ...plan, order }, monday, n))} />
              ))}
            </View>
          </Card>

          <T size={13} weight="700" color={colors.muted}>CÁC TUẦN TỚI</T>
          <Card>
            {weeks.slice(1).map((w) => (
              <View key={w.monday} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 }}>
                <T size={15} color={colors.muted}>Tuần từ {weekLabel(w.monday)}</T>
                <T size={15} weight="700">{w.name}</T>
              </View>
            ))}
          </Card>

          <T size={13} weight="700" color={colors.muted}>THỨ TỰ TRỰC</T>
          <Card>
            {order.map((n, i) => (
              <View key={n} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <T size={16} weight="700" style={{ flex: 1 }}>{i + 1}. {n}</T>
                <Btn variant="secondary" label="↑" accessibilityLabel={`Đưa ${n} lên trước`} height={48} size={18} disabled={i === 0} onPress={() => move(i, -1)} />
                <Btn variant="secondary" label="↓" accessibilityLabel={`Đưa ${n} xuống sau`} height={48} size={18} disabled={i === order.length - 1} onPress={() => move(i, 1)} />
              </View>
            ))}
            <T size={13} color={colors.muted}>Đổi thứ tự chỉ áp dụng từ tuần sau. Mỗi người cần mở app An Tâm trên máy mình và ký đúng tên này.</T>
          </Card>

          <Btn variant="secondary" label="Tắt chia phiên (cả nhà cùng nhận)" height={50} size={15} onPress={() => save(undefined)} />
        </>
      )}
    </Screen>
  );
}
