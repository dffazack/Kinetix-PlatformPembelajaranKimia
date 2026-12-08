import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { DataProvider } from '@/context/DataContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackgroundParticles from '@/components/kinetics/BackgroundParticles';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KINETIX — Rekayasa Laju Reaksi',
  description:
    'Platform pembelajaran kimia interaktif berbasis Kegiatan Belajar terstruktur dan simulasi laboratorium virtual.',
  keywords: [
    'Kinetika Kimia',
    'Laju Reaksi',
    'Teori Tumbukan',
    'Energi Aktivasi',
    'Simulasi Kimia',
    'Kimia SMA',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FCF9EC] text-[#00105B] font-sans antialiased selection:bg-[#C9B5E0] selection:text-[#00105B] relative overflow-x-hidden">
        {/* Layer Partikel Bulat Bertumbukan di Background */}
        <BackgroundParticles />

        {/* Layer Konten Utama */}
        <div className="relative z-10 flex-1 flex flex-col bg-transparent">
          <AuthProvider>
            <DataProvider>
              <Navbar />
              <main className="flex-1 w-full max-w-[1200px] mx-auto px-6 py-8">
                {children}
              </main>
              <Footer />
            </DataProvider>
          </AuthProvider>
        </div>
      </body>
    </html>
  );
}