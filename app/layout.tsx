import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./customToast.css";

const suit = localFont({
  src: [
    {
      path: "../public/fonts/SUIT-Variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-suit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "동영엔터프라이즈 MES",
  description: "동영엔터프라이즈 MES",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${suit.variable} antialiased`}>{children}</body>
    </html>
  );
}
