// Máy bố mẹ: nối máy đo huyết áp / đồng hồ qua Health Connect để số đo tự vào An Tâm.
import { whenReady } from '../../components/WhenReady';

import { useEffect, useState } from 'react';
import { Linking, View } from 'react-native';
import { Back, Banner, Btn, Card, H1, Screen, T } from '../../components/ui';
import { bpSourceText } from '../../domain/deviceBp';
import { formatShortDate, hm } from '../../domain/time';
import { healthStatus, openHealthSettings, requestHealthAccess, type HealthStatus } from '../../services/health';
import { goBack } from '../../services/nav';
import { useCurrentMember, useStore } from '../../state/store';
import { colors } from '../../theme';

const STORE_URL = 'market://details?id=com.google.android.apps.healthdata';

function ParentHealthLink() {
  const { data, syncHealth, setHealthLink } = useStore();
  const m = useCurrentMember();
  const [status, setStatus] = useState<HealthStatus>();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string>();
  useEffect(() => {
    healthStatus().then(setStatus).catch(() => setStatus('unsupported'));
  }, []);
  if (!m) return null;
  const call = m.call.toLowerCase();
  const self = m.self.toLowerCase();
  const on = !!data.healthLink?.on;
  const last = data.healthLink?.last;
  const fromDevice = data.bpReadings.filter((r) => r.memberId === m.id && r.src === 'device').slice(-3).reverse();

  const pull = async () => {
    setBusy(true);
    const n = await syncHealth().catch(() => 0);
    setBusy(false);
    setMsg(n ? `Đã lấy ${n} lần đo mới.` : 'Chưa có số đo mới.');
  };
  const connect = async () => {
    setBusy(true);
    const ok = await requestHealthAccess().catch(() => false);
    setBusy(false);
    if (!ok) {
      setMsg(`Chưa được phép đọc huyết áp. ${m.call} bấm lại và chọn “Cho phép”.`);
      return;
    }
    setHealthLink(true);
    await pull();
  };

  return (
    <Screen>
      <Back onPress={() => goBack('/parent')} />
      <H1 size={30}>Nối máy đo huyết áp</H1>
      <T size={20}>
        {m.call} đo bằng máy như mọi ngày. Số đo tự hiện trong An Tâm và gửi cho các {self}, {call} không cần bấm số.
      </T>

      {status === undefined && <T size={18} color={colors.muted}>Đang kiểm tra điện thoại…</T>}

      {status === 'unsupported' && (
        <Banner tone="amber">
          <T size={18} weight="700">Điện thoại này chưa nối được</T>
          <T size={17}>Cần điện thoại Android có Health Connect. Bản cho iPhone sẽ có sau. {m.call} vẫn ghi huyết áp bằng tay được như cũ.</T>
        </Banner>
      )}

      {status === 'install' && (
        <Card>
          <T size={19} weight="700">Bước 1: Cài Health Connect</T>
          <T size={17}>Ứng dụng miễn phí của Google, nơi các app máy đo gửi số đo vào.</T>
          <Btn label="Mở cửa hàng để cài" height={64} size={20} onPress={() => Linking.openURL(STORE_URL).catch(() => undefined)} />
          <Btn variant="secondary" label="Đã cài xong" height={56} size={18} onPress={() => healthStatus().then(setStatus).catch(() => undefined)} />
        </Card>
      )}

      {status === 'ready' && !on && (
        <Card>
          <T size={19} weight="700">Cho An Tâm đọc số đo</T>
          <T size={17}>
            Trong app của máy đo (Omron Connect, Samsung Health, Mi Fitness…), bật “Health Connect”. Rồi bấm nút dưới, chọn “Cho phép” huyết áp và nhịp
            tim.
          </T>
          <T size={15} color={colors.muted}>An Tâm chỉ đọc huyết áp và nhịp tim, không đọc gì khác, không ghi gì vào Health Connect.</T>
          <Btn label="Nối máy đo" height={68} size={22} disabled={busy} onPress={connect} />
        </Card>
      )}

      {status === 'ready' && on && (
        <Card style={{ backgroundColor: colors.greenSoft }}>
          <T size={20} weight="700" color={colors.greenDark}>✓ Đã nối máy đo</T>
          <T size={17}>{last ? `Lần lấy số gần nhất: ${hm(new Date(last))}, ${formatShortDate(new Date(last))}.` : 'Chưa lấy số lần nào.'}</T>
          <T size={15} color={colors.muted}>App tự lấy số mới mỗi khi {call} mở An Tâm.</T>
          <Btn label="Lấy số ngay" height={60} size={20} disabled={busy} onPress={pull} />
        </Card>
      )}

      {!!msg && <T size={18} weight="700">{msg}</T>}

      {fromDevice.length > 0 && (
        <View style={{ gap: 6 }}>
          <T size={15} weight="700" color={colors.muted}>SỐ ĐO TỪ MÁY GẦN ĐÂY</T>
          {fromDevice.map((r) => (
            <T key={r.at} size={18}>
              {hm(new Date(r.at))} {formatShortDate(new Date(r.at))}: <T size={18} weight="700">{r.sys}/{r.dia}</T>
              {r.pulse != null ? `, nhịp tim ${r.pulse}` : ''} · {bpSourceText(r)}
            </T>
          ))}
        </View>
      )}

      {status === 'ready' && on && (
        <>
          <Btn variant="ghost" size={17} label="Xem hoặc gỡ quyền trong Health Connect" onPress={openHealthSettings} />
          <Btn variant="ghost" size={17} label="Thôi, không lấy số từ máy đo nữa" onPress={() => { setHealthLink(false); setMsg(undefined); }} />
        </>
      )}
    </Screen>
  );
}

export default whenReady(ParentHealthLink);
