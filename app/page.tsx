import { getHomepageData } from '@/lib/public-data';
import { RsvpForm } from '@/app/components/rsvp-form';
import { WishForm } from '@/app/components/wish-form';

const PARTY_TIME_SLOTS = ['7h', '8h', '9h', '10h', '11h', '15h', '16h', '17h'];

type HomePageProps = {
  searchParams?: {
    fb?: string;
  };
};

export default async function HomePage({ searchParams }: HomePageProps) {
  const facebookId = searchParams?.fb?.trim();
  const { profile, photos, latestWishes, guestInvite } = await getHomepageData(facebookId);

  if (!profile) {
    return <main>Chưa có dữ liệu. Hãy chạy seed trước.</main>;
  }

  return (
    <main>
      <section>
        <h1>
          {profile.groomName} & {profile.brideName}
        </h1>
        <p>{profile.loveStory}</p>
        <div className="grid">
          <div className="card">
            <h3>Thông tin cơ bản</h3>
            <p>Nhà trai: {profile.groomParents}</p>
            <p>Nhà gái: {profile.brideParents}</p>
            <p>Địa điểm: {profile.ceremonyLocation}</p>
            <p>STK mừng cưới: {profile.bankAccount}</p>
          </div>
          <div className="card">
            <h3>Thời gian</h3>
            <p>Nạp tài: {new Date(profile.invitationDate).toLocaleString('vi-VN')}</p>
            <p>Thành hôn: {new Date(profile.weddingDate).toLocaleString('vi-VN')}</p>
            <small>Múi giờ hiển thị theo thiết bị khách mời.</small>
          </div>
        </div>
      </section>

      {guestInvite ? (
        <section>
          <h2>Thiệp mời cá nhân hóa</h2>
          <div className="card">
            <p>
              Khách mời: <strong>{guestInvite.fullName}</strong>
            </p>
            <p>
              Vai trò: {guestInvite.side} ({guestInvite.relation})
            </p>
            <p>Nhóm dự tiệc: {guestInvite.groupName}</p>
            <p>Khung giờ mời: {guestInvite.inviteTime}</p>
            <small>Đường dẫn cá nhân hóa đang dùng: ?fb={facebookId}</small>
          </div>
        </section>
      ) : null}

      <section>
        <h2>Ảnh cưới</h2>
        <div className="grid">
          {photos.map((photo) => (
            <article key={photo.id} className="card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.imageUrl} alt={photo.caption ?? 'Ảnh cưới'} width="100%" style={{ borderRadius: 10 }} />
              <p>
                {photo.phase === 'truoc-le' ? 'Trước lễ' : 'Sau lễ'} - {photo.caption}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2>Thời gian dự tiệc</h2>
        <div className="grid">
          {PARTY_TIME_SLOTS.map((slot) => (
            <p key={slot} className="card">
              Khung giờ: {slot}
            </p>
          ))}
        </div>
      </section>

      <section>
        <h2>Xác nhận tham gia</h2>
        <RsvpForm />
      </section>

      <section>
        <h2>Gửi lời chúc</h2>
        <WishForm />
      </section>

      <section>
        <h2>Lời chúc mới nhất</h2>
        <div className="grid">
          {latestWishes.map((wish) => (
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
