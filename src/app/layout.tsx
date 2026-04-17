import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/manrope/latin.css";
import "@fontsource/space-grotesk/latin.css";

import { AppProviders } from "@/components/providers/app-providers";

export const metadata: Metadata = {
  title: "Hasar Süreci Takibi",
  description: "Hasar dosyasının güncel durumu, bekleyen işlemler ve ödeme sürecine ilişkin adımları gösteren takip ekranı.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
