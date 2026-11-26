
"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Store,
  CheckCircle,
  Clock,
  Ban,
  TrendingUp,
  Search,
  Download,
  Plus,
  Star,
  X,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  atelierStatusLabels as statusLabels,
  atelierStatusStyles as statusStyles,
  type Atelier,
  type AtelierStatus as Status,
} from "@/lib/ateliers";
import { useAdmin } from "@/components/store/AdminStore";

export default function AtelyelarPage() {
  const router = useRouter();
  const { ateliers, addAtelier, updateAtelier, removeAtelier, showToast } = useAdmin();
  const [activeTab, setActiveTab] = useState<
    "all" | Status
  >("all");

  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("");

  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    district: "Yunusobod",
    phone: "",
    owner: "",
    services: "",
  });

  // Qidiruv va filter
  const filteredAteliers = useMemo(() => {
    return ateliers.filter((atelier) => {
      const matchesTab =
        activeTab === "all" || atelier.status === activeTab;

      const matchesSearch =
        `${atelier.name} ${atelier.owner} ${atelier.phone}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesDistrict =
        !district || atelier.district === district;

      return matchesTab && matchesSearch && matchesDistrict;
    });
  }, [ateliers, activeTab, search, district]);

  // Statistikalar
  const counts = {
    all: ateliers.length,
    active: ateliers.filter((a) => a.status === "active").length,
    pending: ateliers.filter((a) => a.status === "pending").length,
    blocked: ateliers.filter((a) => a.status === "blocked").length,
  };

  const emptyForm = {
    name: "",
    district: "Yunusobod",
    phone: "",
    owner: "",
    services: "",
  };

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setModal(true);
  }

  function openEdit(atelier: Atelier) {
    setEditingId(atelier.id);
    setForm({
      name: atelier.name,
      district: atelier.district,
      phone: atelier.phone,
      owner: atelier.owner,
      services: atelier.services.join(", "),
    });
    setModal(true);
  }

  function saveAtelier(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const payload = {
      name: form.name,
      district: form.district,
      phone: form.phone,
      owner: form.owner,
      services: form.services
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    if (editingId !== null) {
      updateAtelier(editingId, payload);
      showToast("Atelye yangilandi");
    } else {
      addAtelier({ ...payload, status: "pending" });
      showToast("Yangi atelye qo'shildi");
    }

    setForm(emptyForm);
    setEditingId(null);
    setModal(false);
  }

  function deleteAtelier(id: number) {
    if (window.confirm("Ushbu atelyeni o'chirmoqchimisiz?")) {
      removeAtelier(id);
      showToast("Atelye o'chirildi");
    }
  }

  // CSV eksport
  function exportCSV() {
    const rows = [
      [
        "Atelye",
        "Mas'ul shaxs",
        "Tuman",
        "Telefon",
        "Reyting",
        "Buyurtmalar",
        "Holat",
      ],
      ...filteredAteliers.map((a) => [
        a.name,
        a.owner,
        a.district,
        a.phone,
        a.rating,
        String(a.orders),
        statusLabels[a.status],
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "atelyelar.csv";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-7">
      {/* Sahifa sarlavhasi */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8b7478]">
            Tizim boshqaruvi
            <span className="h-1 w-1 rounded-full bg-[#dac0c1]" />
            <span className="text-[#9b414d]">Baza ko'rinishi</span>
          </div>

          <h1 className="text-2xl font-bold text-[#22191b]">
            Atelyelar boshqaruvi
          </h1>

          <p className="mt-2 text-sm text-[#8b7478]">
            Platformadagi barcha hamkor tikuvchilik atelyelari va ustaxonalar ro'yxati.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg bg-[#f5e4e7] px-4 py-2.5 text-sm font-semibold text-[#4c0315] hover:bg-[#efdfe1]"
          >
            <Download size={17} />
            Eksport (CSV)
          </button>

          <button
            onClick={openCreate}
            className="flex items-center gap-2 rounded-lg bg-[#4c0315] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#6a1b29]"
          >
            <Plus size={19} />
            Yangi atelye qo'shish
          </button>
        </div>
      </div>

      {/* Statistikalar */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Jami atelyelar",
            value: counts.all,
            description: "Barcha atelyelar",
            icon: Store,
            bg: "bg-[#f5e4e7]",
            color: "text-[#4c0315]",
          },
          {
            title: "Faol holatda",
            value: counts.active,
            description: "Faol atelyelar",
            icon: CheckCircle,
            bg: "bg-[#ffdadb]",
            color: "text-[#4c0315]",
          },
          {
            title: "Tekshiruvda",
            value: counts.pending,
            description: "Ko'rib chiqilmoqda",
            icon: Clock,
            bg: "bg-[#eae1da]",
            color: "text-[#635d58]",
          },
          {
            title: "Bloklangan",
            value: counts.blocked,
            description: "Bloklangan atelyelar",
            icon: Ban,
            bg: "bg-[#ffdad6]",
            color: "text-red-700",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-xl border border-[#efdfe1] bg-white p-5 shadow-sm"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8b7478]">
                  {item.title}
                </p>

                <h2 className={`mt-2 text-3xl font-bold ${item.color}`}>
                  {item.value}
                  <span className="ml-2 text-sm font-normal text-[#8b7478]">
                    ta
                  </span>
                </h2>

                <p className="mt-2 flex items-center gap-1 text-xs text-[#8b7478]">
                  <TrendingUp size={14} />
                  {item.description}
                </p>
              </div>

              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
              >
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Qidiruv va filterlar */}
      <div className="space-y-4 rounded-xl border border-[#efdfe1] bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2 rounded-lg bg-[#f5e4e7] p-1">
          {[
            { id: "all", label: "Barchasi" },
            { id: "active", label: "Faol" },
            { id: "pending", label: "Yangi arizalar" },
            { id: "blocked", label: "Bloklangan" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as "all" | Status)}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-white text-[#4c0315] shadow-sm"
                  : "text-[#635d58] hover:text-[#4c0315]"
              }`}
            >
              {tab.label}
              <span className="ml-2 rounded-full bg-[#fbeaec] px-2 py-0.5 text-xs">
                {counts[tab.id as keyof typeof counts]}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b7478]"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Atelye nomi, usta yoki telefon..."
              className="h-10 w-full rounded-lg bg-[#fff0f2] pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[#6a1b29]/20"
            />
          </div>

          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="h-10 rounded-lg bg-[#fff0f2] px-3 text-sm outline-none"
          >
            <option value="">Barcha tumanlar</option>
            <option value="Yunusobod">Yunusobod</option>
            <option value="Mirzo Ulug'bek">Mirzo Ulug'bek</option>
            <option value="Chilonzor">Chilonzor</option>
            <option value="Yakkasaroy">Yakkasaroy</option>
            <option value="Mirobod">Mirobod</option>
          </select>
        </div>
      </div>

      {/* Atelyelar jadvali */}
      <div className="overflow-hidden rounded-xl border border-[#efdfe1] bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-2 border-b border-[#efdfe1] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-[#22191b]">
              Atelyelar ro'yxati
            </h2>
            <p className="mt-1 text-xs text-[#8b7478]">
              Batafsil ma'lumotni ko'rish uchun qatorni bosing
            </p>
          </div>

          <span className="text-sm font-semibold text-[#4c0315]">
            {filteredAteliers.length} ta atelye
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-[#fff0f2] text-xs uppercase text-[#8b7478]">
              <tr>
                <th className="px-5 py-4">Atelye nomi</th>
                <th className="px-5 py-4">Mas'ul shaxs</th>
                <th className="px-5 py-4">Tuman</th>
                <th className="px-5 py-4">Reyting</th>
                <th className="px-5 py-4">Buyurtmalar</th>
                <th className="px-5 py-4">Telefon</th>
                <th className="px-5 py-4">Holati</th>
                <th className="px-5 py-4 text-center">Batafsil</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f5e4e7]">
              {filteredAteliers.map((atelier) => (
                <tr
                  key={atelier.id}
                  onClick={() => router.push(`/atelyelar/${atelier.id}`)}
                  className="cursor-pointer transition hover:bg-[#fff8f8]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#f5e4e7] font-bold text-[#4c0315]">
                        {atelier.initials}
                      </div>

                      <span className="font-semibold text-[#22191b]">
                        {atelier.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-[#635d58]">
                    {atelier.owner}
                  </td>

                  <td className="px-5 py-4 text-[#635d58]">
                    {atelier.district}
                  </td>

                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1">
                      <Star
                        size={15}
                        className="fill-amber-400 text-amber-400"
                      />
                      {atelier.reviews ? atelier.rating : "—"}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    {atelier.orders} ta
                  </td>

                  <td className="px-5 py-4 text-[#635d58]">
                    {atelier.phone}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[atelier.status]}`}
                    >
                      {statusLabels[atelier.status]}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <Link
                      href={`/atelyelar/${atelier.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex rounded-lg p-2 text-[#4c0315] transition hover:bg-[#f5e4e7]"
                      title="Batafsil ko'rish"
                    >
                      <Eye size={19} />
                    </Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openEdit(atelier);
                      }}
                      className="rounded-lg p-2 text-[#4c0315] transition hover:bg-[#f5e4e7]"
                      title="Tahrirlash"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteAtelier(atelier.id);
                      }}
                      className="rounded-lg p-2 text-red-700 transition hover:bg-red-50"
                      title="O'chirish"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAteliers.length === 0 && (
          <div className="py-16 text-center">
            <Store size={36} className="mx-auto text-[#c9aeb3]" />
            <p className="mt-3 font-semibold text-[#4c0315]">
              Atelye topilmadi
            </p>
            <p className="mt-1 text-sm text-[#8b7478]">
              Qidiruv yoki filterlarni o'zgartirib ko'ring.
            </p>
          </div>
        )}
      </div>

      {/* Yangi atelye qo'shish oynasi */}
      {modal && (
        <div
          onClick={() => setModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#efdfe1] bg-[#fff0f2] px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#4c0315] p-2 text-white">
                  <Store size={19} />
                </div>

                <h2 className="text-lg font-bold text-[#4c0315]">
                  {editingId ? "Atelyeni tahrirlash" : "Yangi atelye qo'shish"}
                </h2>
              </div>

              <button
                onClick={() => setModal(false)}
                aria-label="Yopish"
              >
                <X size={22} className="text-[#8b7478]" />
              </button>
            </div>

            <form onSubmit={saveAtelier} className="space-y-4 p-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">
                  Atelye nomi *
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Atelye nomini kiriting"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none focus:ring-2 focus:ring-[#6a1b29]/30"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#635d58]">
                    Tuman *
                  </label>

                  <select
                    value={form.district}
                    onChange={(e) =>
                      setForm({ ...form, district: e.target.value })
                    }
                    className="h-11 w-full rounded-lg bg-[#fff0f2] px-3 text-sm outline-none"
                  >
                    <option>Yunusobod</option>
                    <option>Mirzo Ulug'bek</option>
                    <option>Chilonzor</option>
                    <option>Yakkasaroy</option>
                    <option>Mirobod</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#635d58]">
                    Telefon raqam *
                  </label>

                  <input
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+998 90 000 00 00"
                    className="h-11 w-full rounded-lg bg-[#fff0f2] px-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">
                  Mas'ul shaxs *
                </label>

                <input
                  required
                  value={form.owner}
                  onChange={(e) =>
                    setForm({ ...form, owner: e.target.value })
                  }
                  placeholder="Ism va familiya"
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#635d58]">
                  Xizmat yo'nalishlari
                </label>

                <input
                  value={form.services}
                  onChange={(e) =>
                    setForm({ ...form, services: e.target.value })
                  }
                  placeholder="Kostyum-shim, To'y libosi..."
                  className="h-11 w-full rounded-lg bg-[#fff0f2] px-4 text-sm outline-none"
                />

                <p className="mt-1 text-xs text-[#8b7478]">
                  Xizmatlarni vergul bilan ajrating.
                </p>
              </div>

              <div className="flex justify-end gap-3 border-t border-[#efdfe1] pt-5">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="rounded-lg bg-[#f5e4e7] px-5 py-2.5 text-sm font-semibold text-[#4c0315]"
                >
                  Bekor qilish
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#4c0315] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6a1b29]"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
