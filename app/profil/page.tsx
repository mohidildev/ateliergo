
"use client";

import { useEffect, useState } from "react";
import {
  Settings,
  Store,
  Bell,
  ShieldCheck,
  Globe,
  Mail,
  Phone,
  MapPin,
  Save,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  Palette,
  LogOut,
} from "lucide-react";
import { useAdmin } from "@/components/store/AdminStore";

export default function SettingsPage() {
  const {
    profile,
    notifications: savedNotifications,
    twoFactor,
    twoFactorPin,
    platformActive,
    ready,
    saveProfile,
    saveNotifications,
    changePassword,
    saveSecurity,
    setPlatformActive,
    logout,
    showToast,
  } = useAdmin();
  const [activeTab, setActiveTab] = useState("umumiy");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");

  const [general, setGeneral] = useState(profile);
  const [notifications, setNotifications] = useState(savedNotifications);
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactor,
    pin: twoFactorPin,
  });

  useEffect(() => {
    if (!ready) return;
    setGeneral(profile);
    setNotifications(savedNotifications);
    setSecurity((prev) => ({ ...prev, twoFactor, pin: twoFactorPin }));
  }, [ready, profile, savedNotifications, twoFactor, twoFactorPin]);

  const tabs = [
    { id: "umumiy", label: "Umumiy", icon: <Settings size={18} /> },
    { id: "platforma", label: "Platforma", icon: <Store size={18} /> },
    { id: "bildirishnoma", label: "Bildirishnomalar", icon: <Bell size={18} /> },
    { id: "xavfsizlik", label: "Xavfsizlik", icon: <ShieldCheck size={18} /> },
  ];

  const handleSave = () => {
    let message = "Sozlamalar saqlandi.";

    if (activeTab === "xavfsizlik") {
      const changingPassword =
        security.currentPassword || security.newPassword || security.confirmPassword;
      if (changingPassword) {
        const result = changePassword(
          security.currentPassword,
          security.newPassword,
          security.confirmPassword
        );
        if (!result.ok) {
          setNotice(result.message);
          setSaved(false);
          return;
        }
        setSecurity((prev) => ({
          ...prev,
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        }));
        message = result.message;
      } else {
        message = "Xavfsizlik sozlamalari saqlandi.";
      }
      saveSecurity(security.twoFactor, security.pin || "123456");
    } else {
      saveProfile(general);
      saveNotifications(notifications, security.twoFactor);
      if (activeTab === "platforma") setPlatformActive(platformActive);
    }

    setNotice(message);
    setSaved(true);
    showToast(message);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="text-[#22191b]">
      <div className="mx-auto max-w-[1300px] space-y-7">
        {/* Header */}
        <div>
          <p className="mb-2 text-sm text-[#8c777b]">
            Boshqaruv paneli / Profil
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Admin profili
          </h1>
          <p className="mt-2 text-sm text-[#8c777b]">
            Profilingiz va tizim sozlamalari
          </p>
        </div>

        <section className="overflow-hidden rounded-3xl border border-[#efdfe1] bg-white shadow-sm">
          <div className="bg-[linear-gradient(135deg,#4c0315_0%,#6a1b29_100%)] px-6 py-8 text-white sm:px-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-[#4c0315]">
                {(general.adminName || "A").slice(0, 1).toUpperCase()}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffdadb]">
                  Super Admin
                </p>
                <h2 className="mt-1 text-2xl font-bold">{general.adminName}</h2>
                <p className="mt-1 text-sm text-[#ffdadb]">
                  {general.email} · {general.phone}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
            <InputField
              label="Admin ismi"
              value={general.adminName}
              onChange={(value) =>
                setGeneral({ ...general, adminName: value })
              }
            />
            <div>
              <p className="mb-2 text-sm font-semibold text-[#635d58]">Lavozim</p>
              <div className="flex h-12 items-center rounded-xl border border-[#efdee1] bg-[#fff8f8] px-4 text-sm font-semibold text-[#4c0315]">
                Super Admin
              </div>
            </div>
            <InputField
              label="Elektron pochta"
              value={general.email}
              type="email"
              onChange={(value) => setGeneral({ ...general, email: value })}
            />
            <InputField
              label="Telefon"
              value={general.phone}
              onChange={(value) => setGeneral({ ...general, phone: value })}
            />
          </div>
        </section>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto rounded-2xl border border-[#f0dfe2] bg-white p-2 shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-[#4c0315] text-white"
                  : "text-[#806d71] hover:bg-[#fff0f2]"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* General settings */}
        {activeTab === "umumiy" && (
          <section className="rounded-2xl border border-[#f0dfe2] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-7 flex items-center gap-3 border-b border-[#f3e7e9] pb-5">
              <div className="rounded-xl bg-[#fbeaec] p-3 text-[#6a1b29]">
                <Settings size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Umumiy sozlamalar</h2>
                <p className="mt-1 text-sm text-[#8c777b]">
                  Platformaning asosiy ma'lumotlari
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <InputField
                label="Platforma nomi"
                value={general.name}
                onChange={(value) =>
                  setGeneral({ ...general, name: value })
                }
              />
              <InputField
                label="Elektron pochta"
                value={general.email}
                onChange={(value) =>
                  setGeneral({ ...general, email: value })
                }
                type="email"
              />
              <InputField
                label="Telefon raqami"
                value={general.phone}
                onChange={(value) =>
                  setGeneral({ ...general, phone: value })
                }
              />
              <InputField
                label="Manzil"
                value={general.address}
                onChange={(value) =>
                  setGeneral({ ...general, address: value })
                }
              />
              <div className="md:col-span-2">
                <InputField
                  label="Platforma haqida"
                  value={general.description}
                  onChange={(value) =>
                    setGeneral({ ...general, description: value })
                  }
                />
              </div>

              <SelectField
                label="Til"
                value={general.language}
                options={["O'zbekcha", "Русский", "English"]}
                onChange={(value) =>
                  setGeneral({ ...general, language: value })
                }
              />
              <SelectField
                label="Valyuta"
                value={general.currency}
                options={["UZS (So'm)", "USD ($)", "EUR (€)"]}
                onChange={(value) =>
                  setGeneral({ ...general, currency: value })
                }
              />
            </div>
          </section>
        )}

        {/* Platform settings */}
        {activeTab === "platforma" && (
          <section className="rounded-2xl border border-[#f0dfe2] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-7 flex items-center gap-3 border-b border-[#f3e7e9] pb-5">
              <div className="rounded-xl bg-[#fbeaec] p-3 text-[#6a1b29]">
                <Store size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Platforma sozlamalari</h2>
                <p className="mt-1 text-sm text-[#8c777b]">
                  Sayt ko'rinishi va umumiy ishlash holati
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#f0dfe2] p-4">
                <div className="flex items-center gap-3">
                  <Globe className="text-[#6a1b29]" size={21} />
                  <div>
                    <p className="font-semibold">Platforma holati</p>
                    <p className="mt-1 text-xs text-[#8c777b]">
                      Sayt foydalanuvchilar uchun ochiq
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPlatformActive(!platformActive)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    platformActive
                      ? "bg-[#e9f5ed] text-[#287343]"
                      : "bg-[#ffdadb] text-[#4c0315]"
                  }`}
                >
                  {platformActive ? "Faol" : "Yopiq"}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#f0dfe2] p-4">
                <div className="flex items-center gap-3">
                  <Palette className="text-[#6a1b29]" size={21} />
                  <div>
                    <p className="font-semibold">Dizayn mavzusi</p>
                    <p className="mt-1 text-xs text-[#8c777b]">
                      Platformaning asosiy ranglari
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="h-7 w-7 rounded-lg bg-[#4c0315]" />
                  <span className="h-7 w-7 rounded-lg bg-[#6a1b29]" />
                  <span className="h-7 w-7 rounded-lg bg-[#fff0f2] ring-1 ring-[#efdee1]" />
                </div>
              </div>

              <div className="rounded-xl border border-[#f0dfe2] p-4">
                <p className="font-semibold">Platforma haqida</p>
                <p className="mt-2 text-sm leading-6 text-[#8c777b]">
                  AtelierGo — tikuvchilar, atelyelar va mijozlarni bir joyda
                  birlashtiruvchi platforma. Ushbu boshqaruv paneli orqali
                  platformadagi ma'lumotlarni boshqarish mumkin.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Notifications */}
        {activeTab === "bildirishnoma" && (
          <section className="rounded-2xl border border-[#f0dfe2] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-7 flex items-center gap-3 border-b border-[#f3e7e9] pb-5">
              <div className="rounded-xl bg-[#fbeaec] p-3 text-[#6a1b29]">
                <Bell size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Bildirishnomalar</h2>
                <p className="mt-1 text-sm text-[#8c777b]">
                  Qaysi hodisalar haqida xabar olishni tanlang
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <ToggleRow
                title="Yangi buyurtmalar"
                description="Yangi buyurtma kelganda bildirishnoma"
                checked={notifications.orders}
                onChange={(value) =>
                  setNotifications({ ...notifications, orders: value })
                }
              />
              <ToggleRow
                title="Yangi mijozlar"
                description="Yangi mijoz ro'yxatdan o'tganda"
                checked={notifications.customers}
                onChange={(value) =>
                  setNotifications({ ...notifications, customers: value })
                }
              />
              <ToggleRow
                title="Yangi sharhlar"
                description="Mijoz yangi sharh qoldirganda"
                checked={notifications.reviews}
                onChange={(value) =>
                  setNotifications({ ...notifications, reviews: value })
                }
              />
              <ToggleRow
                title="Email bildirishnomalar"
                description="Elektron pochta orqali xabar olish"
                checked={notifications.email}
                onChange={(value) =>
                  setNotifications({ ...notifications, email: value })
                }
              />
              <ToggleRow
                title="SMS bildirishnomalar"
                description="Telefon raqamiga SMS yuborish"
                checked={notifications.sms}
                onChange={(value) =>
                  setNotifications({ ...notifications, sms: value })
                }
              />
              <ToggleRow
                title="Aksiyalar va yangiliklar"
                description="Platformadagi yangiliklar haqida xabar"
                checked={notifications.promotions}
                onChange={(value) =>
                  setNotifications({ ...notifications, promotions: value })
                }
              />
            </div>
          </section>
        )}

        {/* Security */}
        {activeTab === "xavfsizlik" && (
          <section className="rounded-2xl border border-[#f0dfe2] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-7 flex items-center gap-3 border-b border-[#f3e7e9] pb-5">
              <div className="rounded-xl bg-[#fbeaec] p-3 text-[#6a1b29]">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h2 className="text-lg font-bold">Xavfsizlik sozlamalari</h2>
                <p className="mt-1 text-sm text-[#8c777b]">
                  Hisobingiz xavfsizligini boshqaring
                </p>
              </div>
            </div>

            <div className="max-w-2xl space-y-5">
              <div className="flex items-center gap-3 rounded-xl bg-[#fff8f8] p-4">
                <Lock size={22} className="text-[#6a1b29]" />
                <div>
                  <p className="font-semibold">Parolni o'zgartirish</p>
                  <p className="mt-1 text-xs text-[#8c777b]">
                    Yangi parol yaratish uchun maydonlarni to'ldiring
                  </p>
                </div>
              </div>

              <PasswordField
                label="Joriy parol"
                value={security.currentPassword}
                show={showPassword}
                onChange={(value) =>
                  setSecurity({ ...security, currentPassword: value })
                }
                onToggle={() => setShowPassword(!showPassword)}
              />
              <PasswordField
                label="Yangi parol"
                value={security.newPassword}
                show={showPassword}
                onChange={(value) =>
                  setSecurity({ ...security, newPassword: value })
                }
                onToggle={() => setShowPassword(!showPassword)}
              />
              <PasswordField
                label="Yangi parolni tasdiqlang"
                value={security.confirmPassword}
                show={showPassword}
                onChange={(value) =>
                  setSecurity({ ...security, confirmPassword: value })
                }
                onToggle={() => setShowPassword(!showPassword)}
              />

              <div className="border-t border-[#f3e7e9] pt-5">
                <ToggleRow
                  title="Ikki bosqichli himoya"
                  description="Hisobga kirishda qo'shimcha tasdiqlash"
                  checked={security.twoFactor}
                  onChange={(value) =>
                    setSecurity({ ...security, twoFactor: value })
                  }
                />
                {security.twoFactor ? (
                  <label className="mt-4 block">
                    <span className="mb-2 block text-sm font-semibold text-[#635d58]">
                      Tasdiqlash kodi
                    </span>
                    <input
                      value={security.pin}
                      onChange={(event) =>
                        setSecurity({ ...security, pin: event.target.value })
                      }
                      inputMode="numeric"
                      maxLength={6}
                      className="h-12 w-full rounded-xl border border-[#efdee1] bg-[#fff8f8] px-4 text-sm outline-none"
                    />
                  </label>
                ) : null}
              </div>

              <p className="text-xs leading-5 text-[#9b858a]">
                Joriy parol: Atelyago123. Yangi parol kamida 6 ta belgidan iborat bo'lsin. Standart tasdiqlash kodi: 123456.
              </p>
            </div>
          </section>
        )}

        {/* Save */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#f0dfe2] bg-white p-5 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold">O'zgarishlarni saqlash</p>
            <p className="mt-1 text-xs text-[#8c777b]">
              {notice || "Sozlamalarni saqlash tugmasini bosing"}
            </p>
          </div>

          <button
            onClick={handleSave}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#4c0315] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#6a1b29] sm:w-auto"
          >
            {saved ? <CheckCircle size={18} /> : <Save size={18} />}
            {saved ? "Saqlandi" : "Saqlash"}
          </button>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#f5e4e7] px-6 py-3 text-sm font-semibold text-[#4c0315] sm:w-auto"
          >
            <LogOut size={18} />
            Chiqish
          </button>
        </div>
      </div>
    </div>
  );
}

function InputField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#efdee1] bg-[#fffafa] px-4 py-3 text-sm outline-none transition focus:border-[#6a1b29]"
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#efdee1] bg-[#fffafa] px-4 py-3 text-sm outline-none focus:border-[#6a1b29]"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function ToggleRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-[#f0dfe2] p-4">
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs text-[#8c777b]">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-[#6a1b29]" : "bg-[#d9c9cc]"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function PasswordField({
  label,
  value,
  show,
  onChange,
  onToggle,
}: {
  label: string;
  value: string;
  show: boolean;
  onChange: (value: string) => void;
  onToggle: () => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-[#efdee1] bg-[#fffafa] px-4 py-3 pr-12 text-sm outline-none focus:border-[#6a1b29]"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8c777b]"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </label>
  );
}
