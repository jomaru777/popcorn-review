//遷移ごとに切り替わる
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "ポッピン[Poppin] - ポップコーンレビューアプリ",
  description: "広島県内の映画館のポップコーンレビューアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
