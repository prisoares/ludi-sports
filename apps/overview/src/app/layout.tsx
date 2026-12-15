import type { Metadata } from 'next';
import { Barlow_Condensed, Figtree } from 'next/font/google';
import './globals.css';

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const body = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LUDI — visão geral do projeto',
  description:
    'Marketplace brasileiro de reserva de quadras. Resumo do MVP, stack e como experimentar.',
  openGraph: {
    title: 'LUDI — visão geral do projeto',
    description:
      'O que é o LUDI, o que já está pronto, a stack e como ver o demo.',
    images: ['/ludi-partner-demo-still.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
