import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/StoreProvider';
import Header from '@/components/Header';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  icons: {
    icon: '/icon.png', // Asegúrate de que el archivo esté en /public
  },
  title: 'De todo un Tin | Tienda online',
  description:
    'Explora el catálogo de De todo un Tin y prepara tu pedido por WhatsApp.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <footer className="footer">
            <div>
              <strong>De todo un Tin</strong>
              <p>Catálogo independiente · La Habana, Cuba</p>
            </div>
            <Link href="/informacion">Métodos de pago y entregas</Link>
          </footer>
        </StoreProvider>
        <Analytics />
      </body>
    </html>
  );
}