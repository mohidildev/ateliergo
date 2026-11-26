"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Scissors } from "lucide-react";
import { useAdmin } from "@/components/store/AdminStore";
import BrandMark from "@/components/ui/BrandMark";

export default function LoginPage() {
  const router = useRouter();
  const { login, twoFactor, profile } = useAdmin();
  const [email, setEmail] = useState(profile.email);
  const [password, setPassword] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = login(email, password, pin);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    router.replace("/");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <form
        onSubmit={submit}
        className="w-full max-w-md rounded-[1.75rem] border border-[#efdfe1] bg-white p-8 shadow-[0_24px_50px_-28px_rgba(76,3,21,0.5)]"
      >
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4c0315] text-white">
            <Scissors size={22} />
          </div>
          <div>
            <h1 className="leading-none">
              <BrandMark size="lg" />
            </h1>
            <p className="text-sm text-[#8b7478]">Admin kirish</p>
          </div>
        </div>

        <label className="mb-4 block">
          <span className="mb-2 block text-sm font-semibold text-[#635d58]">
            Email
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none"
          />
        </label>

        <label className="mb-4 block">
          <span className="mb-2 block text-sm font-semibold text-[#635d58]">
            Parol
          </span>
          <input
            required
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none"
          />
        </label>

        {twoFactor ? (
          <label className="mb-4 block">
            <span className="mb-2 block text-sm font-semibold text-[#635d58]">
              Tasdiqlash kodi
            </span>
            <input
              required
              inputMode="numeric"
              value={pin}
              onChange={(event) => setPin(event.target.value)}
              placeholder="6 ta raqam"
              className="h-11 w-full rounded-xl bg-[#fff0f2] px-4 text-sm outline-none"
            />
          </label>
        ) : null}

        {error ? (
          <p className="mb-4 text-sm font-medium text-red-700">{error}</p>
        ) : (
          <p className="mb-4 text-xs leading-5 text-[#8b7478]">
            Demo kirish: {profile.email} / Atelyago123
            {twoFactor ? ". Ikki bosqichli kod profil sozlamasida." : ""}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-full bg-[#4c0315] py-3 text-sm font-semibold text-white hover:bg-[#6a1b29]"
        >
          Kirish
        </button>
      </form>
    </div>
  );
}
