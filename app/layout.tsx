import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AdminProvider } from "@/components/store/AdminStore";
import AppShell from "@/components/layout/AppShell";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "AtelierGo | Admin Panel",
  description: "AtelierGo platformasini boshqarish tizimi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen bg-[#fff8f8] text-[#22191b] antialiased">
        <AdminProvider>
          <AppShell>{children}</AppShell>
        </AdminProvider>
      </body>
    </html>
  );
}
