import './globals.css';

export const metadata = {
  title: 'رادار الزراعي — واسط',
  description: 'منصة المعلومات والخدمات الزراعية في محافظة واسط'
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
