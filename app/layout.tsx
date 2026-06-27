import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Donation Dashboard',
  description: 'Fast, free donation detail website using Next.js and Google Sheets as a database.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
