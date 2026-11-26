"use client";

import type { ReactNode } from "react";
import { useParams } from "next/navigation";
import {
  CalendarDays,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  Star,
} from "lucide-react";
import DetailPage from "@/components/ui/DetailPage";
import { formatSpent } from "@/lib/customers";
import { useAdmin } from "@/components/store/AdminStore";

export default function CustomerDetailPage() {
  const params = useParams<{ id: string }>();
  const { customers } = useAdmin();
  const customer = customers.find((item) => String(item.id) === params.id);

  if (!customer) {
    return (
      <DetailPage
        backHref="/mijozlar"
        backLabel="Mijozlar"
        eyebrow="Mijoz"
        title="Topilmadi"
        description="Bu mijoz ro'yxatda yo'q."
      >
        <p className="text-sm text-[#635d58]">Qidiruvdan boshqa mijozni tanlang.</p>
      </DetailPage>
    );
  }

  const initials = customer.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <DetailPage
      backHref="/mijozlar"
      backLabel="Mijozlar"
      eyebrow="Mijoz ma'lumotlari"
      title={customer.name}
      description={customer.email}
      badge={
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            customer.status === "Faol"
              ? "bg-[#e9f5ed] text-[#287343]"
              : "bg-[#f3eeee] text-[#887579]"
          }`}
        >
          {customer.status}
        </span>
      }
    >
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f5e4e7] text-lg font-bold text-[#4c0315]">
          {initials}
        </div>
        <div>
          <p className="text-sm text-[#8b7478]">Ro'yxatdan o'tgan</p>
          <p className="font-semibold text-[#22191b]">{customer.joined}</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field icon={<Mail size={18} />} label="Email" value={customer.email} />
        <Field icon={<Phone size={18} />} label="Telefon" value={customer.phone} />
        <Field icon={<MapPin size={18} />} label="Manzil" value={customer.location} />
        <Field
          icon={<CalendarDays size={18} />}
          label="Qo'shilgan sana"
          value={customer.joined}
        />
        <Field
          icon={<ShoppingBag size={18} />}
          label="Buyurtmalar"
          value={`${customer.orders} ta`}
        />
        <Field
          icon={<Star size={18} />}
          label="Jami xarid"
          value={formatSpent(customer.spent)}
        />
      </div>
    </DetailPage>
  );
}

function Field({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[#efdfe1] p-4">
      <div className="rounded-xl bg-[#fbeaec] p-2 text-[#4c0315]">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-[#8b7478]">{label}</p>
        <p className="mt-0.5 break-words text-sm font-semibold text-[#22191b]">
          {value}
        </p>
      </div>
    </div>
  );
}
