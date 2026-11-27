import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'رادار الزراعي',
  description: 'المعلومات والخدمات الزراعية الموثوقة في واسط'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
