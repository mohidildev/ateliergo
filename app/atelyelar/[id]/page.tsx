"use client";

import type { ReactNode } from "react";
import { useParams } from "next/navigation";
import {
  Check,
  ClipboardList,
  MapPin,
  Pencil,
  Phone,
  Scissors,
  Star,
  User,
  Users,
  X,
} from "lucide-react";
import DetailPage from "@/components/ui/DetailPage";
import {
  atelierStatusLabels,
  atelierStatusStyles,
  type AtelierStatus,
} from "@/lib/ateliers";
import { useAdmin } from "@/components/store/AdminStore";

export default function AtelierDetailPage() {
  const params = useParams<{ id: string }>();
  const { ateliers, setAtelierStatus } = useAdmin();
  const atelier = ateliers.find((item) => String(item.id) === params.id);

  function changeStatus(status: AtelierStatus) {
    if (!atelier) return;
    setAtelierStatus(atelier.id, status);
  }

  if (!atelier) {
    return (
      <DetailPage
        backHref="/atelyelar"
        backLabel="Atelyelar"
        eyebrow="Atelye"
        title="Topilmadi"
        description="Bu atelye ro'yxatda yo'q."
      >
        <p className="text-sm text-[#635d58]">
          Boshqa yozuvni tanlang yoki ro'yxatga qayting.
        </p>
      </DetailPage>
    );
  }

  return (
    <DetailPage
      backHref="/atelyelar"
      backLabel="Atelyelar"
      eyebrow="Atelye ma'lumotlari"
      title={atelier.name}
      description={`Toshkent, ${atelier.district}`}
      badge={
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${atelierStatusStyles[atelier.status]}`}
        >
          {atelierStatusLabels[atelier.status]}
        </span>
      }
    >
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f5e4e7] text-xl font-bold text-[#4c0315]">
          {atelier.initials}
        </div>
        <div>
          <p className="flex items-center gap-1 text-sm text-[#8b7478]">
            <MapPin size={15} />
            Toshkent, {atelier.district}
          </p>
          <p className="mt-1 text-sm font-medium text-[#22191b]">
            {atelier.owner}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl bg-[#fff0f2] p-4">
          <Star className="mb-2 fill-amber-400 text-amber-400" size={20} />
          <p className="text-xs text-[#8b7478]">Reyting</p>
          <p className="mt-1 text-2xl font-bold text-[#4c0315]">
            {atelier.reviews ? atelier.rating : "—"}
          </p>
        </div>
        <div className="rounded-2xl bg-[#fff0f2] p-4">
          <ClipboardList className="mb-2 text-[#4c0315]" size={20} />
          <p className="text-xs text-[#8b7478]">Buyurtmalar</p>
          <p className="mt-1 text-2xl font-bold text-[#4c0315]">
            {atelier.orders} ta
          </p>
        </div>
        <div className="rounded-2xl bg-[#fff0f2] p-4">
          <Users className="mb-2 text-[#4c0315]" size={20} />
          <p className="text-xs text-[#8b7478]">Sharhlar</p>
          <p className="mt-1 text-2xl font-bold text-[#4c0315]">
            {atelier.reviews} ta
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Info icon={<User size={18} />} label="Mas'ul shaxs" value={atelier.owner} />
        <Info icon={<Phone size={18} />} label="Telefon" value={atelier.phone} />
        <Info
          icon={<MapPin size={18} />}
          label="Manzil"
          value={`Toshkent, ${atelier.district}`}
        />
      </div>

      <div>
        <h2 className="mb-3 flex items-center gap-2 font-bold text-[#22191b]">
          <Scissors size={18} className="text-[#9b414d]" />
          Xizmat yo'nalishlari
        </h2>
        <div className="flex flex-wrap gap-2">
          {atelier.services.map((service) => (
            <span
              key={service}
              className="rounded-full bg-[#f5e4e7] px-3 py-2 text-sm font-medium text-[#4c0315]"
            >
              {service}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="mb-3 font-bold text-[#22191b]">Holatni boshqarish</h2>
        {atelier.status === "pending" ? (
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => changeStatus("active")}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#4c0315] py-3 text-sm font-semibold text-white hover:bg-[#6a1b29]"
            >
              <Check size={17} />
              Tasdiqlash
            </button>
            <button
              onClick={() => changeStatus("blocked")}
              className="flex items-center justify-center gap-2 rounded-xl bg-red-100 py-3 text-sm font-semibold text-red-700 hover:bg-red-200"
            >
              <X size={17} />
              Rad etish
            </button>
          </div>
        ) : (
          <button
            onClick={() =>
              changeStatus(atelier.status === "active" ? "blocked" : "active")
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5e4e7] py-3 text-sm font-semibold text-[#4c0315] hover:bg-[#efdfe1]"
          >
            <Pencil size={16} />
            {atelier.status === "active" ? "Bloklash" : "Faollashtirish"}
          </button>
        )}
      </div>
    </DetailPage>
  );
}

function Info({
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
      <div>
        <p className="text-xs text-[#8b7478]">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#22191b]">{value}</p>
      </div>
    </div>
  );
}
