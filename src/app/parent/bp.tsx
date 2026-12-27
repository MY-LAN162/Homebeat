import { whenReady } from '../../components/WhenReady';

import { router } from 'expo-router';
import { goBack } from '../../services/nav';
import { useState } from 'react';
import { View } from 'react-native';
import { Back, Banner, Btn, Card, H1, Screen, Stepper, T } from '../../components/ui';
import { formatShortDate, hm } from '../../domain/time';
import { isBpHigh } from '../../domain/alerts';
import { useCurrentMember, useStore } from '../../state/store';
import { colors } from '../../theme';

function ParentBp() {
  const { data, addBp } = useStore();
  const m = useCurrentMember();
  const last = [...data.bpReadings].reverse().find((r) => r.memberId === m?.id);
  const [sys, setSys] = useState(last?.sys ?? 130);
  const [dia, setDia] = useState(last?.dia ?? 80);
  const [pulse, setPulse] = useState(last?.pulse ?? 75);
  // Số mặc định là lần đo trước: phải chỉnh ít nhất số trên hoặc số dưới thì mới lưu được,
  // để không lỡ gửi lại số cũ khi chưa đo.
  const [touched, setTouched] = useState(false);
  if (!m) return null;
  const s = data.settings;
  const high = isBpHigh(sys, dia, s);
  const recent = data.bpReadings.filter((r) => r.memberId === m.id).slice(-3).reverse();
  // So với lần đo trước, nói bằng lời cho dễ hiểu.
  const cmp = last ? (sys < last.sys - 4 ? 'Số trên thấp hơn lần trước.' : sys > last.sys + 4 ? 'Số trên cao hơn lần trước.' : 'Gần bằng lần trước.') : undefined;

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Back onPress={() => goBack('/parent')} />
        <H1 size={26}>Huyết áp hôm nay</H1>
      </View>
      <T size={17} color={colors.muted}>{m.call} nhìn máy đo, bấm vào số để gõ, hoặc giữ nút + / − cho số chạy nhanh.</T>
      <Stepper label="Số trên" sub="số to nhất trên máy đo (SYS)" value={sys} onChange={(v) => { setSys(v); setTouched(true); }} />
      <Stepper label="Số dưới" sub="số ở giữa (DIA)" value={dia} onChange={(v) => { setDia(v); setTouched(true); }} />
      <Stepper label="Nhịp tim" sub="số nhỏ nhất (PUL)" value={pulse} onChange={setPulse} min={30} max={200} />
      <Banner tone={high ? 'amber' : 'green'}>
        <T size={16} weight="600" color={high ? colors.amberDark : colors.greenDark}>
          {high
            ? `Huyết áp cao, từ mức các ${m.self.toLowerCase()} dặn (${s.bpSys}/${s.bpDia}) trở lên. An Tâm sẽ báo cho các ${m.self.toLowerCase()}.`
            : `Huyết áp ổn, dưới mức ${s.bpSys}/${s.bpDia}.`}
        </T>
      </Banner>
      {recent.length > 0 && (
        <Card style={{ gap: 4 }}>
          <T size={17} weight="700">Mấy lần đo trước</T>
          {recent.map((r) => (
            <T key={r.at} size={18}>
              {formatShortDate(new Date(r.at))} {hm(new Date(r.at))}: <T size={18} weight="700" color={isBpHigh(r.sys, r.dia, s) ? colors.amberDark : colors.ink}>{r.sys}/{r.dia}</T>
            </T>
          ))}
          {cmp && <T size={17} color={colors.muted}>{cmp}</T>}
        </Card>
      )}
      <View style={{ flex: 1 }} />
      {!touched && (
        <T size={17} weight="600" color={colors.amberDark} style={{ textAlign: 'center' }}>
          Đo xong, {m.call.toLowerCase()} chỉnh số trên và số dưới cho đúng máy đo rồi mới lưu.
        </T>
      )}
      <Btn
        label={`Lưu và gửi cho các ${m.self.toLowerCase()}`}
        height={72}
        size={21}
        disabled={!touched}
        onPress={() => {
          addBp(m.id, sys, dia, pulse);
          goBack('/parent');
        }}
      />
      <Btn
        variant="ghost"
        size={17}
        label={data.healthLink?.on ? '✓ Đã nối máy đo: số đo tự vào' : 'Máy đo có Bluetooth? Nối để số tự vào'}
        onPress={() => router.push('/parent/health-link')}
      />
    </Screen>
  );
}

export default whenReady(ParentBp);
