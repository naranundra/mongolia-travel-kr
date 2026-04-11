import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Sans } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
  weight: ["400", "500", "700", "800"]
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  weight: ["400", "500", "700", "800"]
});

export const metadata: Metadata = {
  title: "Mongolia Travel",
  description: "Travel website for Korean visitors to Mongolia"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      className={`${notoSans.variable} ${notoSansKr.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}