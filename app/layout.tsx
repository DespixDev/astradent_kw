import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['cyrillic', 'latin'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AstraDent — стоматологическая клиника в Москве',
  description: 'Лечение, имплантация, виниры, отбеливание и детская стоматология. Без боли. Рассрочка 0%. Гарантия 5 лет.',
  openGraph: {
    title: 'AstraDent — стоматологическая клиника',
    description: 'Улыбка, которой вы гордитесь. Без боли. Рассрочка 0%. Гарантия 5 лет.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
