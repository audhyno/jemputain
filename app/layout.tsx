import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "JemputAin - Bandingkan Tiket Pesawat & Kereta",
  description:
    "Cari dan bandingkan harga tiket pesawat & kereta API Indonesia. Estimasi harga, durasi, rute. Semua di browser.",
};

export const viewport: Viewport = {
  themeColor: "#0a0d12",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `(function(){try{if(localStorage.getItem('jemputain-theme')==='light')document.documentElement.classList.add('light');}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={inter.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <div className="backdrop" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
