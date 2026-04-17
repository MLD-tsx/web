'use client';

import { FormEvent, useState } from 'react';

export function WishForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      guestName: String(formData.get('guestName') ?? ''),
      content: String(formData.get('content') ?? '')
    };

    const response = await fetch('/api/wishes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    setLoading(false);

    if (response.ok) {
      setStatus('Lời chúc đã được gửi ❤️');
      event.currentTarget.reset();
    } else {
      setStatus('Gửi thất bại, vui lòng thử lại.');
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid">
      <label>
        Họ tên
        <input name="guestName" required />
      </label>
      <label>
        Lời chúc
        <textarea name="content" rows={4} required />
      </label>
      <button disabled={loading} type="submit">
        {loading ? 'Đang gửi...' : 'Gửi lời chúc'}
      </button>
      {status ? <p className={status.includes('được gửi') ? 'success' : 'error'}>{status}</p> : null}
    </form>
  );
}
