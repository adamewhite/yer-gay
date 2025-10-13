import './globals.css';
import { Pinyon_Script } from 'next/font/google';

const bbh = Pinyon_Script({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400'], // optional
});

export const metadata = { title: 'Hyacinth' };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className={bbh.className}>{children}</body>
    </html>
  );
}
