import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thiệp cưới online | Tối ưu chi phí',
  description: 'Website cưới full-stack Next.js tối ưu chi phí hạ tầng và dễ mở rộng.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
