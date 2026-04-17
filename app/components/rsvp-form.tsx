'use client';

import { FormEvent, useState } from 'react';

export function RsvpForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      guestName: String(formData.get('guestName') ?? ''),
      isAttending: formData.get('isAttending') === 'yes',
      seatCode: String(formData.get('seatCode') ?? '') || undefined
    };

    const response = await fetch('/api/rsvp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    setLoading(false);

    if (response.ok) {
      setStatus('Đã xác nhận thành công. Cảm ơn bạn!');
      event.currentTarget.reset();
    } else {
      setStatus('Không thể gửi xác nhận. Vui lòng thử lại.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid">
      <label>
        Họ tên
        <input name="guestName" placeholder="Nguyễn Văn A" required />
      </label>
      <label>
        Tham gia?
        <select name="isAttending" defaultValue="yes">
          <option value="yes">Có</option>
          <option value="no">Không</option>
        </select>
      </label>
      <label>
        Mã bàn (nếu có)
        <input name="seatCode" placeholder="A1" />
      </label>
      <button disabled={loading} type="submit">
        {loading ? 'Đang gửi...' : 'Xác nhận tham gia'}
      </button>
      {status ? <p className={status.includes('thành công') ? 'success' : 'error'}>{status}</p> : null}
    </form>
  );
}
