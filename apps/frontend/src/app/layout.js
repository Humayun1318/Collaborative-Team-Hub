import './globals.css';

export const metadata = {
  title: 'Collaborative Team Hub',
  description: 'Team collaboration platform',
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}