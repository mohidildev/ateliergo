"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Bell, ChevronDown, Menu } from "lucide-react";
import { useAdmin } from "@/components/store/AdminStore";

export default function Header({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const { profile, orders, customers, ateliers, reviews, notifications } =
    useAdmin();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);

  const results = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (text.length < 2) return [];

    const found: { href: string; title: string; hint: string }[] = [];

    orders.forEach((order) => {
      const blob = `${order.id} ${order.customer} ${order.phone} ${order.product}`.toLowerCase();
      if (blob.includes(text)) {
        found.push({
          href: `/buyurtmalar/${order.id}`,
          title: `${order.customer} · #${order.id}`,
          hint: order.product,
        });
      }
    });
    customers.forEach((customer) => {
      const blob = `${customer.name} ${customer.email} ${customer.phone}`.toLowerCase();
      if (blob.includes(text)) {
        found.push({
          href: `/mijozlar/${customer.id}`,
          title: customer.name,
          hint: customer.phone,
        });
      }
    });
    ateliers.forEach((atelier) => {
      const blob = `${atelier.name} ${atelier.owner} ${atelier.phone}`.toLowerCase();
      if (blob.includes(text)) {
        found.push({
          href: `/atelyelar/${atelier.id}`,
          title: atelier.name,
          hint: atelier.district,
        });
      }
    });
    reviews.forEach((review) => {
      const blob = `${review.customer} ${review.comment} ${review.atelier}`.toLowerCase();
      if (blob.includes(text)) {
        found.push({
          href: `/sharhlar/${review.id}`,
          title: review.customer,
          hint: review.atelier,
        });
      }
    });

    return found.slice(0, 8);
  }, [query, orders, customers, ateliers, reviews]);

  const alerts = useMemo(() => {
    const items: { href: string; title: string; hint: string }[] = [];
    if (notifications.orders) {
      orders
        .filter((order) => order.status === "Yangi")
        .forEach((order) =>
          items.push({
            href: `/buyurtmalar/${order.id}`,
            title: `Yangi buyurtma #${order.id}`,
            hint: order.customer,
          })
        );
    }
    if (notifications.reviews) {
      reviews
        .filter((review) => review.status === "Kutilmoqda")
        .forEach((review) =>
          items.push({
            href: `/sharhlar/${review.id}`,
            title: "Sharh tasdiq kutmoqda",
            hint: review.customer,
          })
        );
    }
    if (notifications.customers) {
      ateliers
        .filter((atelier) => atelier.status === "pending")
        .forEach((atelier) =>
          items.push({
            href: `/atelyelar/${atelier.id}`,
            title: "Atelye tekshiruvda",
            hint: atelier.name,
          })
        );
    }
    return items;
  }, [notifications, orders, reviews, ateliers]);

  return (
    <header className="sticky top-4 z-30 mb-6 flex h-16 items-center justify-between gap-3 rounded-[1.35rem] border border-[#efdfe1] bg-white/90 px-3 shadow-[0_18px_40px_-30px_rgba(76,3,21,0.55)] backdrop-blur-xl sm:px-4">
      <button
        type="button"
        aria-label="Menyu"
        onClick={onMenu}
        className="rounded-full bg-[#fff8f8] p-2.5 text-[#4c0315] ring-1 ring-[#efdfe1] lg:hidden"
      >
        <Menu size={18} />
      </button>

      <div className="relative min-w-0 flex-1 max-w-md">
        <div className="flex items-center gap-3 rounded-full bg-[#fff8f8] px-4 py-2.5 ring-1 ring-[#efdfe1]">
          <Search size={17} className="shrink-0 text-[#8b7478]" />
          <input
            type="text"
            value={query}
            placeholder="Qidirish..."
            onChange={(event) => {
              setQuery(event.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            className="w-full bg-transparent text-sm text-[#22191b] outline-none placeholder:text-[#a18b8f]"
          />
        </div>

        {searchOpen && query.trim().length >= 2 ? (
          <div className="absolute left-0 right-0 top-12 z-40 overflow-hidden rounded-2xl border border-[#efdfe1] bg-white shadow-lg">
            {results.length === 0 ? (
              <p className="px-4 py-3 text-sm text-[#8b7478]">Hech narsa topilmadi</p>
            ) : (
              results.map((item) => (
                <button
                  key={item.href + item.title}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                    router.push(item.href);
                  }}
                  className="block w-full px-4 py-3 text-left hover:bg-[#fff8f8]"
                >
                  <p className="text-sm font-semibold text-[#22191b]">{item.title}</p>
                  <p className="text-xs text-[#8b7478]">{item.hint}</p>
                </button>
              ))
            )}
          </div>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="relative">
          <button
            type="button"
            aria-label="Bildirishnomalar"
            onClick={() => setAlertsOpen((open) => !open)}
            className="relative rounded-full bg-[#fff8f8] p-2.5 text-[#635d58] ring-1 ring-[#efdfe1] transition hover:bg-[#fbeaec] hover:text-[#4c0315]"
          >
            <Bell size={18} />
            {alerts.length > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4c0315] px-1 text-[10px] font-bold text-white">
                {alerts.length}
              </span>
            ) : null}
          </button>

          {alertsOpen ? (
            <div className="absolute right-0 top-12 z-40 w-72 overflow-hidden rounded-2xl border border-[#efdfe1] bg-white shadow-lg">
              <p className="border-b border-[#efdfe1] px-4 py-3 text-sm font-semibold">
                Bildirishnomalar
              </p>
              {alerts.length === 0 ? (
                <p className="px-4 py-4 text-sm text-[#8b7478]">Yangi xabar yo'q</p>
              ) : (
                alerts.map((item) => (
                  <Link
                    key={item.href + item.title}
                    href={item.href}
                    onClick={() => setAlertsOpen(false)}
                    className="block px-4 py-3 hover:bg-[#fff8f8]"
                  >
                    <p className="text-sm font-semibold text-[#22191b]">{item.title}</p>
                    <p className="text-xs text-[#8b7478]">{item.hint}</p>
                  </Link>
                ))
              )}
            </div>
          ) : null}
        </div>

        <Link
          href="/profil"
          className="flex items-center gap-3 rounded-full bg-[#fff8f8] py-1.5 pl-1.5 pr-3 ring-1 ring-[#efdfe1] transition hover:bg-[#fbeaec]"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4c0315] text-sm font-semibold text-white">
            {profile.adminName.slice(0, 1).toUpperCase()}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-tight text-[#22191b]">
              {profile.adminName}
            </p>
            <p className="text-[11px] text-[#8b7478]">Super Admin</p>
          </div>
          <ChevronDown size={16} className="hidden text-[#8b7478] sm:block" />
        </Link>
      </div>
    </header>
  );
}
