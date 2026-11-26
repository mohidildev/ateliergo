
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Users,
  UserCheck,
  UserPlus,
  ShoppingBag,
  Star,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import { useAdmin } from "@/components/store/AdminStore";

const formatMoney = (amount: number) =>
  String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";

export default function CustomersPage() {
  const router = useRouter();
  const {
    customers,
    setCustomerStatus,
    addCustomer,
    updateCustomer,
    removeCustomer,
    showToast,
  } = useAdmin();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Barchasi");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "Toshkent shahri",
    status: "Faol" as "Faol" | "Nofaol",
  });

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search);

      const matchesFilter =
        filter === "Barchasi" || customer.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [customers, search, filter]);

  const pageSize = 5;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / pageSize)
  );

  const visibleCustomers = filteredCustomers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const activeCount = customers.filter(
    (customer) => customer.status === "Faol"
  ).length;

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  );

  const toggleStatus = (id: number) => {
    setCustomerStatus(
      id,
      customers.find((customer) => customer.id === id)?.status === "Faol"
        ? "Nofaol"
        : "Faol"
    );
  };

  return (
    <div className="text-[#22191b]">
      <div className="mx-auto max-w-[1500px] space-y-7">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm text-[#8c777b]">
              Boshqaruv paneli / Mijozlar
            </p>
            <h1 className="text-3xl font-bold tracking-tight">
              Mijozlar
            </h1>
            <p className="mt-2 text-sm text-[#8c777b]">
              Platformadagi barcha mijozlarni boshqaring
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({
                name: "",
                email: "",
                phone: "",
                location: "Toshkent shahri",
                status: "Faol",
              });
              setModal(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#4c0315] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6a1b29]"
          >
            <UserPlus size={18} />
            Yangi mijoz
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Jami mijozlar"
            value={customers.length.toString()}
            subtitle="Barcha ro'yxatdan o'tganlar"
            icon={<Users size={21} />}
          />
          <StatCard
            title="Faol mijozlar"
            value={activeCount.toString()}
            subtitle="Faol hisoblar"
            icon={<UserCheck size={21} />}
          />
          <StatCard
            title="Jami buyurtmalar"
            value={totalOrders.toString()}
            subtitle="Mijozlar buyurtmalari"
            icon={<ShoppingBag size={21} />}
          />
          <StatCard
            title="Umumiy xaridlar"
            value={formatMoney(totalSpent)}
            subtitle="Barcha mijozlar bo'yicha"
            icon={<Star size={21} />}
            small
          />
        </div>

        {/* Customer list */}
        <section className="overflow-hidden rounded-2xl border border-[#f0dfe2] bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#f3e7e9] p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold">Barcha mijozlar</h2>
              <p className="mt-1 text-sm text-[#8c777b]">
                Mijozlar ro'yxati va ularning ma'lumotlari
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#a58e93]"
                />
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Mijozni qidirish..."
                  className="w-full rounded-xl border border-[#efdee1] bg-[#fffafa] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#6a1b29] sm:w-64"
                />
              </div>

              <div className="relative">
                <SlidersHorizontal
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8c777b]"
                />
                <select
                  value={filter}
                  onChange={(e) => {
                    setFilter(e.target.value);
                    setPage(1);
                  }}
                  className="w-full appearance-none rounded-xl border border-[#efdee1] bg-[#fffafa] py-3 pl-9 pr-8 text-sm outline-none focus:border-[#6a1b29] sm:w-40"
                >
                  <option>Barchasi</option>
                  <option>Faol</option>
                  <option>Nofaol</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#fff8f8] text-xs uppercase tracking-wider text-[#8c777b]">
                <tr>
                  <th className="px-6 py-4 font-semibold">Mijoz</th>
                  <th className="px-6 py-4 font-semibold">Telefon</th>
                  <th className="px-6 py-4 font-semibold">Buyurtmalar</th>
                  <th className="px-6 py-4 font-semibold">Xaridlar</th>
                  <th className="px-6 py-4 font-semibold">Holati</th>
                  <th className="px-6 py-4 text-right font-semibold">
                    Amallar
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f5e9eb]">
                {visibleCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    onClick={() => router.push(`/mijozlar/${customer.id}`)}
                    className="cursor-pointer transition hover:bg-[#fffafa]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5e4e7] text-sm font-bold text-[#6a1b29]">
                          {customer.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="font-semibold text-[#35272a]">
                            {customer.name}
                          </p>
                          <p className="mt-1 text-xs text-[#9b858a]">
                            {customer.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-[#635d58]">
                      {customer.phone}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold">
                      {customer.orders} ta
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold">
                      {formatMoney(customer.spent)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          customer.status === "Faol"
                            ? "bg-[#e9f5ed] text-[#287343]"
                            : "bg-[#f3eeee] text-[#887579]"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/mijozlar/${customer.id}`}
                          onClick={(e) => e.stopPropagation()}
                          title="Batafsil"
                          className="rounded-lg p-2 text-[#6a1b29] transition hover:bg-[#fbeaec]"
                        >
                          <Eye size={18} />
                        </Link>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingId(customer.id);
                            setForm({
                              name: customer.name,
                              email: customer.email,
                              phone: customer.phone,
                              location: customer.location,
                              status: customer.status,
                            });
                            setModal(true);
                          }}
                          title="Tahrirlash"
                          className="rounded-lg p-2 text-[#6a1b29] transition hover:bg-[#fbeaec]"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm("Mijozni o'chirmoqchimisiz?")) {
                              removeCustomer(customer.id);
                              showToast("Mijoz o'chirildi");
                            }
                          }}
                          title="O'chirish"
                          className="rounded-lg p-2 text-red-700 transition hover:bg-red-50"
                        >
                          <Trash2 size={18} />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStatus(customer.id);
                          }}
                          title="Holatni o'zgartirish"
                          className="rounded-lg px-3 py-2 text-xs font-semibold text-[#6a1b29] transition hover:bg-[#fbeaec]"
                        >
                          {customer.status === "Faol"
                            ? "Faolsizlantirish"
                            : "Faollashtirish"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {visibleCustomers.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-6 py-16 text-center text-sm text-[#9b858a]"
                    >
                      Mijozlar topilmadi
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#f3e7e9] px-5 py-4 sm:flex-row">
            <p className="text-sm text-[#8c777b]">
              Jami {filteredCustomers.length} ta mijoz
            </p>

            <div className="flex items-center gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="rounded-lg border border-[#efdee1] p-2 text-[#6a1b29] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="px-3 text-sm font-semibold">
                {page} / {totalPages}
              </span>

              <button
                disabled={page >= totalPages}
                onClick={() => setPage((prev) => prev + 1)}
                className="rounded-lg border border-[#efdee1] p-2 text-[#6a1b29] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </div>

      {modal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (editingId !== null) {
                updateCustomer(editingId, form);
                showToast("Mijoz yangilandi");
              } else {
                addCustomer(form);
                showToast("Yangi mijoz qo'shildi");
              }
              setModal(false);
            }}
            className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-6 shadow-2xl"
          >
            <h2 className="text-lg font-bold text-[#4c0315]">
              {editingId ? "Mijozni tahrirlash" : "Yangi mijoz"}
            </h2>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ism" className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none" />
            <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Telefon" className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none" />
            <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Manzil" className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none" />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "Faol" | "Nofaol" })} className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none">
              <option>Faol</option>
              <option>Nofaol</option>
            </select>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setModal(false)} className="rounded-xl bg-[#f5e4e7] px-4 py-2 text-sm font-semibold text-[#4c0315]">Bekor</button>
              <button type="submit" className="rounded-xl bg-[#4c0315] px-4 py-2 text-sm font-semibold text-white">Saqlash</button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon,
  small = false,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  small?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#f0dfe2] bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm font-medium text-[#8c777b]">{title}</p>
        <div className="rounded-xl bg-[#fbeaec] p-3 text-[#6a1b29]">
          {icon}
        </div>
      </div>
      <h3 className={`${small ? "text-xl" : "text-3xl"} font-bold`}>
        {value}
      </h3>
      <p className="mt-2 text-xs text-[#a18d91]">{subtitle}</p>
    </div>
  );
}
