import './globals.css';

export const metadata = {
  title: 'AreaHive – Connect Locally',
  description: 'Share updates, find services, and connect with your neighborhood.',
  manifest: '/manifest.webmanifest',
  themeColor: '#0f766e',
  icons: { apple: '/icons/icon-192.png', icon: '/icons/icon-192.png' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
