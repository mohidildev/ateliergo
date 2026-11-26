import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AdminProvider } from "@/components/store/AdminStore";
import AppShell from "@/components/layout/AppShell";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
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
    <html lang="uz" className={sans.variable}>
      <body className="min-h-screen bg-[#fff8f8] font-[family-name:var(--font-sans)] text-[#22191b] antialiased">
        <AdminProvider>
          <AppShell>{children}</AppShell>
        </AdminProvider>
      </body>
    </html>
  );
}
