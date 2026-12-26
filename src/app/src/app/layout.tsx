import './globals.css';

export const metadata = {
  title: 'ULTRON CORE',
  description: 'ИИ-система Альтрон',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
