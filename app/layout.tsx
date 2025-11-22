import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CillaBooks - Toko Buku Online Terlengkap',
  description: 'Temukan koleksi buku terlengkap dengan harga terbaik. Pre-order, new arrivals, english books, dan stationery.',
  keywords: 'toko buku, beli buku online, pre-order buku, buku terbaru, english books, stationery',
  authors: [{ name: 'CillaBooks Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}