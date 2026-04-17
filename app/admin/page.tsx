import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const [guests, expenses] = await Promise.all([
    prisma.guest.findMany({ orderBy: { updatedAt: 'desc' }, take: 50 }),
    prisma.expense.findMany({ orderBy: { createdAt: 'desc' }, take: 50 })
  ]);

  const attending = guests.filter((guest) => guest.isAttending === true).length;
  const totalGift = guests.reduce((sum, guest) => sum + guest.giftAmount, 0);
  const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0);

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
        </div>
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
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
