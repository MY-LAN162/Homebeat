import { diffData, mergeRemote, shared, toDoc } from '../syncdiff';
import { emptyData, type AppData, type Member } from '../types';

const BO: Member = { id: 'bo', name: 'Hùng', call: 'Bố', self: 'Con', allergies: 'Penicillin', bloodType: 'O+', conditions: ['Tiểu đường'] };

describe('hồ sơ sức khỏe chờ bố mẹ đồng ý', () => {
  it('chưa đồng ý: không gửi hồ sơ sức khỏe lên máy chủ, vẫn gửi tên', () => {
    const doc = toDoc('members', BO);
    expect(doc).toMatchObject({ id: 'bo', name: 'Hùng' });
    expect(doc).not.toHaveProperty('allergies');
    expect(doc).not.toHaveProperty('bloodType');
  });
  it('bản máy chủ (chưa có hồ sơ) không xóa hồ sơ trên máy con', () => {
    const local: AppData = { ...emptyData(), members: [BO] };
    const merged = mergeRemote(local, { members: [{ id: 'bo', name: 'Hùng', call: 'Bố', self: 'Con' }] });
    expect(merged.members[0].allergies).toBe('Penicillin');
  });
  it('bố bấm đồng ý trên máy bố → máy con tự gửi hồ sơ lên', () => {
    const base = shared({ ...emptyData(), members: [{ id: 'bo', name: 'Hùng', call: 'Bố', self: 'Con' }] });
    const at = '2026-12-25T01:00:00.000Z';
    const remote = mergeRemote({ ...emptyData(), members: [BO] }, { members: [{ id: 'bo', name: 'Hùng', call: 'Bố', self: 'Con', consentAt: at }] });
    // Máy chủ đã có consentAt (do máy bố ghi); máy con chưa gửi hồ sơ.
    const serverNow = shared({ ...emptyData(), members: [{ id: 'bo', name: 'Hùng', call: 'Bố', self: 'Con', consentAt: at }] });
    expect(remote.members[0].consentAt).toBe(at);
    const w = diffData(serverNow, shared(remote));
    expect(w).toHaveLength(1);
    expect(w[0]).toMatchObject({ op: 'update', coll: 'members', id: 'bo' });
    expect((w[0] as { data: Record<string, unknown> }).data).toMatchObject({ allergies: 'Penicillin', bloodType: 'O+' });
    expect(base.members[0]).not.toHaveProperty('consentAt');
  });
});
