// Trang chủ bố mẹ: những gì con gửi tới, hiện to ở đầu trang.
//  - Lời nhắn của con chưa xem: chữ thật to, tự đọc to một lần, bấm "Đã xem" (con thấy "Bố đã xem").
//  - SOS hôm nay đã có con bấm "Con đã thấy": thẻ xanh để bố mẹ yên tâm.
import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { dateKey, hm } from '../domain/time';
import type { Member } from '../domain/types';
import { speak } from '../services/speech';
import { playVoice } from '../services/voice';
import { useStore } from '../state/store';
import { colors } from '../theme';
import { quickReplies } from '../domain/pushRules';
import { Btn, Card, SpeakButton, T } from './ui';

export function ParentInbox({ m }: { m: Member }) {
  const { data, now, markMessageSeen, replyToChildren } = useStore();
  const call = m.call.toLowerCase();
  const msgs = (data.messages ?? []).filter((x) => x.memberId === m.id);
  const unseen = msgs.filter((x) => !x.fromParent && !x.seenAt).sort((a, b) => a.at.localeCompare(b.at));
  // Lời nhắn vừa xem (trong 2 giờ) mà bố mẹ chưa trả lời: hiện các câu trả lời bấm một lần.
  const lastSeen = msgs.filter((x) => !x.fromParent && x.seenAt).sort((a, b) => (a.seenAt ?? '').localeCompare(b.seenAt ?? '')).pop();
  const replied = lastSeen && msgs.some((x) => x.fromParent && x.at > (lastSeen.seenAt ?? ''));
  const askReply = !unseen.length && lastSeen && !replied && now.getTime() - new Date(lastSeen.seenAt ?? 0).getTime() < 2 * 3600_000;
  const acked = [...data.sosEvents]
    .reverse()
    .find((e) => e.memberId === m.id && !e.cancelled && e.ackBy && dateKey(new Date(e.at)) === dateKey(now));

  // Tự đọc to lời nhắn mới (mỗi lời nhắn một lần), trừ khi con đã tắt "tự đọc to".
  const spoken = useRef(new Set<string>());
  const first = unseen[0];
  useEffect(() => {
    if (!first || data.settings.autoSpeak === false || spoken.current.has(first.id)) return;
    spoken.current.add(first.id);
    // Lời nhắn giọng nói: đọc một câu báo rồi phát giọng của con.
    if (first.audio) speak(`${m.self} ${first.from} gửi lời nhắn bằng giọng nói. ${m.call} nghe nhé.`, { onDone: () => void playVoice(first.audio ?? '', first.id).catch(() => undefined) });
    else speak(`${m.self} ${first.from} nhắn ${call}: ${first.text}`);
  }, [first, m.self, call, data.settings.autoSpeak]);

  return (
    <>
      {acked && (
        <Card style={{ backgroundColor: colors.green, gap: 4 }}>
          <T size={22} weight="700" color={colors.white}>
            ✓ {m.self} {acked.ackBy} đã thấy SOS
          </T>
          <T size={18} color={colors.white}>
            Lúc {acked.ackAt ? hm(new Date(acked.ackAt)) : ''}. {m.self} đang lo cho {call}, {call} để điện thoại bên cạnh nhé.
          </T>
        </Card>
      )}
      {unseen.map((x) => (
        <Card key={x.id} style={{ gap: 10, borderWidth: 3, borderColor: colors.green }}>
          <T size={17} weight="700" color={colors.greenDark}>
            {m.self} {x.from} nhắn {call} · {hm(new Date(x.at))}
          </T>
          {x.audio ? (
            <Btn variant="blue" label={`▶ Nghe lời ${m.self.toLowerCase()} nhắn${x.dur ? ` (${x.dur} giây)` : ''}`} height={72} size={22} onPress={() => void playVoice(x.audio ?? '', x.id).catch(() => undefined)} />
          ) : (
            <>
              <T size={28} weight="700">“{x.text}”</T>
              <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
                <SpeakButton text={`${m.self} ${x.from} nhắn ${call}: ${x.text}`} label="Đọc lại" />
              </View>
            </>
          )}
          <Btn label="Đã xem" height={64} size={22} onPress={() => markMessageSeen(x.id)} />
        </Card>
      ))}
      {askReply && lastSeen && (
        <Card style={{ gap: 10 }}>
          <T size={19} weight="700">Trả lời {m.self.toLowerCase()} {lastSeen.from}:</T>
          <QuickReplies m={m} onPick={(t) => replyToChildren(m.id, t)} />
        </Card>
      )}
    </>
  );
}

/** Các câu bố mẹ bấm để nhắn các con. Nút to, mỗi câu một dòng. */
export function QuickReplies({ m, onPick }: { m: Member; onPick: (text: string) => void }) {
  return (
    <View style={{ gap: 8 }}>
      {quickReplies(m).map((t) => (
        <Btn key={t} variant="secondary" label={t} height={60} size={20} onPress={() => onPick(t)} />
      ))}
    </View>
  );
}
