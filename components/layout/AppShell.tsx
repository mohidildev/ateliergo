"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { useAdmin } from "@/components/store/AdminStore";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, authenticated, platformActive, toast } = useAdmin();
  const [menuOpen, setMenuOpen] = useState(false);
  const isLogin = pathname === "/login";

  useEffect(() => {
    if (!ready) return;
    if (!authenticated && !isLogin) router.replace("/login");
    if (authenticated && isLogin) router.replace("/");
  }, [ready, authenticated, isLogin, router]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  if (isLogin) {
    return <main className="min-h-screen">{children}</main>;
  }

  if (!ready || !authenticated) {
    return (
      <>
        <div className="flex min-h-screen items-center justify-center text-sm text-[#8b7478]">
          {!ready ? "Yuklanmoqda..." : "Kirish sahifasiga o'tilmoqda..."}
        </div>
        {/* Instant Navigation uchun children doim render bo'lishi kerak */}
        <div hidden>{children}</div>
      </>
    );
  }

  return (
    <>
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen ? (
        <button
          type="button"
          aria-label="Menyuni yopish"
          className="fixed inset-0 z-30 bg-[#22191b]/30 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <div className="min-h-screen px-4 py-4 lg:pl-[17.75rem] lg:pr-6">
        <Header onMenu={() => setMenuOpen(true)} />
        {!platformActive ? (
          <div className="mb-4 rounded-2xl bg-[#4c0315] px-4 py-3 text-sm font-medium text-white">
            Platforma hozir yopiq. Mijozlar yangi buyurtma qoldira olmaydi.
          </div>
        ) : null}
        <main className="pb-6">{children}</main>
      </div>

      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-2xl bg-[#4c0315] px-5 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      ) : null}
    </>
  );
}
