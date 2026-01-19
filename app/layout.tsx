import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./customToast.css";
import MySidebar from "@/components/layout/sidebar";
import AppLayout from "@/components/layout/appLayout";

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
  title: "JTI MES",
  description: "JTI MES",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${suit.variable} antialiased`}>
        {children}
        {/* <AppLayout sidebar={<MySidebar />}>
          <div className="p-4">{children}</div>
        </AppLayout> */}
      </body>
    </html>
  );
}
