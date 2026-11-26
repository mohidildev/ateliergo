"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Store,
  Tags,
  ShoppingBag,
  Users,
  MessageSquare,
  UserRound,
  Scissors,
} from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";

const menuItems = [
  { name: "Boshqaruv paneli", href: "/", icon: LayoutDashboard },
  { name: "Atelyelar", href: "/atelyelar", icon: Store },
  { name: "Kategoriyalar", href: "/kategoriyalar", icon: Tags },
  { name: "Buyurtmalar", href: "/buyurtmalar", icon: ShoppingBag },
  { name: "Mijozlar", href: "/mijozlar", icon: Users },
  { name: "Sharhlar", href: "/sharhlar", icon: MessageSquare },
  { name: "Profil", href: "/profil", icon: UserRound },
];

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={`fixed bottom-4 top-4 z-40 flex w-[15.75rem] flex-col overflow-hidden rounded-[1.75rem] border border-[#efdfe1] bg-white shadow-[0_24px_50px_-28px_rgba(76,3,21,0.5)] transition-transform ${
        open ? "left-4 translate-x-0" : "left-4 max-lg:-translate-x-[120%]"
      } lg:left-4 lg:translate-x-0`}
    >
      <div className="h-1.5 shrink-0 bg-[#4c0315]" />

      <div className="flex shrink-0 items-center gap-3 px-5 pb-5 pt-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#4c0315] text-white shadow-md shadow-[#4c0315]/25">
          <Scissors size={22} />
        </div>

        <div>
          <h1 className="leading-none">
            <BrandMark size="md" />
          </h1>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#8b7478]">
            Admin
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a18b8f]">
          Menyu
        </p>

        {menuItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-[#4c0315] text-white shadow-md shadow-[#4c0315]/25"
                  : "text-[#635d58] hover:bg-[#fbeaec] hover:text-[#4c0315]"
              }`}
            >
              <Icon size={18} className="shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="shrink-0 p-3">
        <div className="rounded-2xl bg-[linear-gradient(160deg,#4c0315_0%,#6a1b29_100%)] p-4 text-white">
          <BrandMark size="sm" onDark />
          <p className="mt-1 text-xs text-[#ffdadb]">
            Platform boshqaruv tizimi
          </p>
        </div>
      </div>
    </aside>
  );
}
