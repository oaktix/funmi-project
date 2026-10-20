import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Fabulous Funmi @ 60 | Funmilayo Ogunbanwo's 60th Birthday",
  description:
    "Official invitation and RSVP platform for Funmilayo Ogunbanwo's 60th birthday celebration on January 27, 2027, at De-Signature Tower Hotels and Suites, Ibadan (Plot 153 GRA, Jericho Roundabout, beside Manhattan Hall, Jericho Ibadan).",
  openGraph: {
    title: "Fabulous Funmi @ 60 | Funmilayo Ogunbanwo's 60th Birthday",
    description:
      "Join us to celebrate six decades of grace, love, and life. January 27, 2027, De-Signature Tower Hotels and Suites, Ibadan.",
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
