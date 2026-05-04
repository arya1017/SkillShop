import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const skillshopSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-skillshop",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Skill Shop",
  description: "Book household repair workers and manage jobs on the go.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5d94c3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={skillshopSans.variable}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
