"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ateliers as seedAteliers, type Atelier, type AtelierStatus } from "@/lib/ateliers";
import { categories as seedCategories, type Category } from "@/lib/categories";
import { orders as seedOrders, type Order, type OrderStatus } from "@/lib/orders";
import { customers as seedCustomers, type Customer } from "@/lib/customers";
import { reviews as seedReviews, type Review } from "@/lib/reviews";

export type Profile = {
  adminName: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  language: string;
  currency: string;
  description: string;
};

export type Notifications = {
  orders: boolean;
  customers: boolean;
  reviews: boolean;
  email: boolean;
  sms: boolean;
  promotions: boolean;
};

type StoreData = {
  ateliers: Atelier[];
  categories: Category[];
  orders: Order[];
  customers: Customer[];
  reviews: Review[];
  profile: Profile;
  notifications: Notifications;
  twoFactor: boolean;
  twoFactorPin: string;
  platformActive: boolean;
  authenticated: boolean;
  password: string;
};

const STORAGE_KEY = "ateliergo-admin";

const seed: StoreData = {
  ateliers: seedAteliers,
  categories: seedCategories,
  orders: seedOrders,
  customers: seedCustomers,
  reviews: seedReviews,
  profile: {
    adminName: "Administrator",
    name: "AtelierGo",
    email: "info@atelyago.uz",
    phone: "+998 90 123 45 67",
    address: "Toshkent shahri, O'zbekiston",
    language: "O'zbekcha",
    currency: "UZS (So'm)",
    description: "Atelyelar va mijozlarni birlashtiruvchi platforma",
  },
  notifications: {
    orders: true,
    customers: true,
    reviews: true,
    email: true,
    sms: false,
    promotions: false,
  },
  twoFactor: false,
  twoFactorPin: "123456",
  platformActive: true,
  authenticated: false,
  password: "Atelyago123",
};

type AdminStore = StoreData & {
  ready: boolean;
  toast: string | null;
  showToast: (message: string) => void;
  addAtelier: (atelier: Omit<Atelier, "id" | "initials" | "rating" | "reviews" | "orders">) => void;
  updateAtelier: (id: number, patch: Partial<Atelier>) => void;
  removeAtelier: (id: number) => void;
  setAtelierStatus: (id: number, status: AtelierStatus) => void;
  addCategory: (category: Omit<Category, "id" | "ateliers" | "orders" | "icon">) => void;
  updateCategory: (id: number, patch: Partial<Category>) => void;
  removeCategory: (id: number) => void;
  addOrder: (order: Omit<Order, "id" | "status" | "master" | "category" | "date">) => void;
  updateOrder: (id: string, patch: Partial<Order>) => void;
  removeOrder: (id: string) => void;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  addCustomer: (customer: Omit<Customer, "id" | "orders" | "spent" | "joined">) => void;
  updateCustomer: (id: number, patch: Partial<Customer>) => void;
  removeCustomer: (id: number) => void;
  setCustomerStatus: (id: number, status: Customer["status"]) => void;
  setReviewStatus: (id: number, status: Review["status"]) => void;
  removeReview: (id: number) => void;
  saveProfile: (profile: Profile) => void;
  saveNotifications: (notifications: Notifications, twoFactor: boolean) => void;
  saveSecurity: (twoFactor: boolean, twoFactorPin: string) => void;
  setPlatformActive: (active: boolean) => void;
  login: (email: string, password: string, pin: string) => { ok: boolean; message: string };
  logout: () => void;
  changePassword: (
    currentPassword: string,
    nextPassword: string,
    confirmPassword: string
  ) => { ok: boolean; message: string };
};

const AdminContext = createContext<AdminStore | null>(null);

function initialsOf(name: string) {
  const letters = name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return letters || name.slice(0, 2).toUpperCase();
}

export function AdminProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoreData>(seed);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Partial<StoreData>;
        setData({
          ...seed,
          ...parsed,
          profile: {
            ...seed.profile,
            ...parsed.profile,
            name:
              !parsed.profile?.name ||
              parsed.profile.name === "Atelyago" ||
              parsed.profile.name === "Ateliergo"
                ? "AtelierGo"
                : parsed.profile.name,
          },
          notifications: { ...seed.notifications, ...parsed.notifications },
        });
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, ready]);

  const api = useMemo<AdminStore>(() => {
    return {
      ...data,
      ready,
      toast,
      showToast(message) {
        if (toastTimer.current) clearTimeout(toastTimer.current);
        setToast(message);
        toastTimer.current = setTimeout(() => setToast(null), 2800);
      },
      addAtelier(atelier) {
        setData((prev) => ({
          ...prev,
          ateliers: [
            {
              ...atelier,
              id: Date.now(),
              initials: initialsOf(atelier.name),
              rating: "0",
              reviews: 0,
              orders: 0,
            },
            ...prev.ateliers,
          ],
        }));
      },
      updateAtelier(id, patch) {
        setData((prev) => ({
          ...prev,
          ateliers: prev.ateliers.map((item) =>
            item.id === id
              ? {
                  ...item,
                  ...patch,
                  initials: patch.name ? initialsOf(patch.name) : item.initials,
                }
              : item
          ),
        }));
      },
      removeAtelier(id) {
        setData((prev) => ({
          ...prev,
          ateliers: prev.ateliers.filter((item) => item.id !== id),
        }));
      },
      setAtelierStatus(id, status) {
        setData((prev) => ({
          ...prev,
          ateliers: prev.ateliers.map((item) =>
            item.id === id ? { ...item, status } : item
          ),
        }));
      },
      addCategory(category) {
        setData((prev) => ({
          ...prev,
          categories: [
            {
              ...category,
              id: Date.now(),
              ateliers: 0,
              orders: 0,
              icon: "✂️",
            },
            ...prev.categories,
          ],
        }));
      },
      updateCategory(id, patch) {
        setData((prev) => ({
          ...prev,
          categories: prev.categories.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        }));
      },
      removeCategory(id) {
        setData((prev) => ({
          ...prev,
          categories: prev.categories.filter((item) => item.id !== id),
        }));
      },
      addOrder(order) {
        setData((prev) => ({
          ...prev,
          orders: [
            {
              ...order,
              id: "AT-" + Math.floor(1000 + Math.random() * 9000),
              master: "Biriktirilmagan",
              category: "Yangi buyurtma",
              date: (() => {
                const now = new Date();
                const day = String(now.getDate()).padStart(2, "0");
                const month = String(now.getMonth() + 1).padStart(2, "0");
                return `${day}.${month}.${now.getFullYear()}`;
              })(),
              status: "Yangi",
            },
            ...prev.orders,
          ],
        }));
      },
      setOrderStatus(id, status) {
        setData((prev) => ({
          ...prev,
          orders: prev.orders.map((item) =>
            item.id === id ? { ...item, status } : item
          ),
        }));
      },
      updateOrder(id, patch) {
        setData((prev) => ({
          ...prev,
          orders: prev.orders.map((item) =>
            item.id === id ? { ...item, ...patch, id: item.id } : item
          ),
        }));
      },
      removeOrder(id) {
        setData((prev) => ({
          ...prev,
          orders: prev.orders.filter((item) => item.id !== id),
        }));
      },
      addCustomer(customer) {
        const today = new Date();
        const joined = `${String(today.getDate()).padStart(2, "0")}.${String(today.getMonth() + 1).padStart(2, "0")}.${today.getFullYear()}`;
        setData((prev) => ({
          ...prev,
          customers: [
            {
              ...customer,
              id: Date.now(),
              orders: 0,
              spent: 0,
              joined,
            },
            ...prev.customers,
          ],
        }));
      },
      updateCustomer(id, patch) {
        setData((prev) => ({
          ...prev,
          customers: prev.customers.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
        }));
      },
      removeCustomer(id) {
        setData((prev) => ({
          ...prev,
          customers: prev.customers.filter((item) => item.id !== id),
        }));
      },
      setCustomerStatus(id, status) {
        setData((prev) => ({
          ...prev,
          customers: prev.customers.map((item) =>
            item.id === id ? { ...item, status } : item
          ),
        }));
      },
      setReviewStatus(id, status) {
        setData((prev) => ({
          ...prev,
          reviews: prev.reviews.map((item) =>
            item.id === id ? { ...item, status } : item
          ),
        }));
      },
      removeReview(id) {
        setData((prev) => ({
          ...prev,
          reviews: prev.reviews.filter((item) => item.id !== id),
        }));
      },
      saveProfile(profile) {
        setData((prev) => ({ ...prev, profile }));
      },
      saveNotifications(notifications, twoFactor) {
        setData((prev) => ({ ...prev, notifications, twoFactor }));
      },
      saveSecurity(twoFactor, twoFactorPin) {
        setData((prev) => ({ ...prev, twoFactor, twoFactorPin }));
      },
      setPlatformActive(active) {
        setData((prev) => ({ ...prev, platformActive: active }));
      },
      login(email, password, pin) {
        if (email.trim().toLowerCase() !== data.profile.email.toLowerCase()) {
          return { ok: false, message: "Bu email bilan admin topilmadi." };
        }
        if (password !== data.password) {
          return { ok: false, message: "Parol noto'g'ri." };
        }
        if (data.twoFactor && pin !== data.twoFactorPin) {
          return { ok: false, message: "Tasdiqlash kodi noto'g'ri." };
        }
        setData((prev) => ({ ...prev, authenticated: true }));
        return { ok: true, message: "" };
      },
      logout() {
        setData((prev) => ({ ...prev, authenticated: false }));
      },
      changePassword(currentPassword, nextPassword, confirmPassword) {
        if (currentPassword !== data.password) {
          return { ok: false, message: "Joriy parol noto'g'ri." };
        }
        if (nextPassword.length < 6) {
          return { ok: false, message: "Yangi parol kamida 6 ta belgidan iborat bo'lsin." };
        }
        if (nextPassword !== confirmPassword) {
          return { ok: false, message: "Yangi parollar bir-biriga mos kelmadi." };
        }
        setData((prev) => ({ ...prev, password: nextPassword }));
        return { ok: true, message: "Parol yangilandi." };
      },
    };
  }, [data, ready, toast]);

  return <AdminContext.Provider value={api}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const store = useContext(AdminContext);
  if (!store) {
    throw new Error("useAdmin AdminProvider ichida ishlatilishi kerak.");
  }
  return store;
}
