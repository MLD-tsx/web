import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { createExpense, createGuest } from '@/app/admin/actions';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const [guests, expenses, wishes] = await Promise.all([
    prisma.guest.findMany({ orderBy: { updatedAt: 'desc' }, take: 50 }),
    prisma.expense.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
    prisma.wish.findMany({ orderBy: { createdAt: 'desc' }, take: 20 })
  ]);

  const attending = guests.filter((guest) => guest.isAttending === true).length;
  const totalGift = guests.reduce((sum, guest) => sum + guest.giftAmount, 0);
  const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = totalGift - totalExpense;

  return (
    <main>
      <section>
        <h1>Admin hậu cần (chi phí thấp)</h1>
        <p>Không cần dashboard SaaS: tận dụng server component + SQLite để giảm cost vận hành.</p>
        <div className="grid">
          <p className="card">Khách mời: {guests.length}</p>
          <p className="card">Số khách xác nhận tham gia: {attending}</p>
          <p className="card">Tiền mừng tạm tính: {totalGift.toLocaleString('vi-VN')} VND</p>
          <p className="card">Tổng chi: {totalExpense.toLocaleString('vi-VN')} VND</p>
          <p className="card">Cân đối ngân sách: {balance.toLocaleString('vi-VN')} VND</p>
        </div>
      </section>

      <section>
        <h2>Thêm / cập nhật khách mời</h2>
        <form action={createGuest} className="grid">
          <input name="fullName" placeholder="Họ tên" required />
          <input name="side" placeholder="Nhà trai / nhà gái" defaultValue="khach" />
          <input name="relation" placeholder="Quan hệ" defaultValue="ban-be" />
          <input name="address" placeholder="Địa chỉ" />
          <input name="facebookId" placeholder="facebook id (tùy chọn)" />
          <input name="groupName" placeholder="Nhóm bàn" defaultValue="A" />
          <input name="inviteTime" placeholder="Giờ mời" defaultValue="11h" />
          <input name="giftAmount" type="number" placeholder="Tiền mừng (nếu có)" defaultValue={0} />
          <button type="submit">Lưu khách mời</button>
        </form>
      </section>

      <section>
        <h2>Thêm khoản chi</h2>
        <form action={createExpense} className="grid">
          <input name="item" placeholder="Hạng mục" required />
          <input name="amount" type="number" placeholder="Số tiền" required />
          <input name="note" placeholder="Ghi chú" />
          <button type="submit">Lưu khoản chi</button>
        </form>
      </section>

      <section>
        <h2>Danh sách khách mời</h2>
        <div className="grid">
          {guests.map((guest) => (
            <article key={guest.id} className="card">
              <h3>{guest.fullName}</h3>
              <p>Nhóm: {guest.groupName}</p>
              <p>Giờ mời: {guest.inviteTime}</p>
              <p>Tham gia: {guest.isAttending === null ? 'Chưa phản hồi' : guest.isAttending ? 'Có' : 'Không'}</p>
              {guest.facebookId ? (
                <p>
                  Link cá nhân hóa:{' '}
                  <Link href={`/?fb=${encodeURIComponent(guest.facebookId)}`}>Mở thiệp</Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Lời chúc gần đây</h2>
        <div className="grid">
          {wishes.map((wish) => (
            <article key={wish.id} className="card">
              <p>{wish.content}</p>
              <small>- {wish.guestName}</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
