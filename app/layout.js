import { Spectral } from "next/font/google";
import "./globals.scss";

const spectral = Spectral({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-spectral",
  display: "swap",
});

export const metadata = {
  title: "MH Soul — Kişi kostyumları, Bakı",
  description: "MH Soul: kişi kostyumları, smoking, palto. Stilist, dərzi xidməti, pulsuz parkinq. Azərbaycan prospekti 73A, Bakı.",
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#1d1712",
};

export default function RootLayout({ children }) {
  return (
    <html lang="az" className={spectral.variable}>
      <body>{children}</body>
    </html>
  );
}
