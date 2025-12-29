"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import LogoutButton from "@/components/LogoutButton";

export default function HomeClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/login"); 
        return;
      }

      setEmail(data.session.user.email ?? null);
      setLoading(false);
    });
  }, [router]);

  if (loading) {
    return (
      <div className="w-full bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500">Checking session…</p>
      </div>
    );
  }

  return (
    <header className="w-full flex items-center justify-between bg-purple-700 shadow px-6 py-4 mt-2 rounded-xl">
      {/* Left */}
      <p className="text-lg text-white">
        Welcome{" "}
        <span className="font-semibold text-purple-200">
          {email}
        </span>
      </p>

      {/* Right */}
      <LogoutButton />
    </header>
  );
}
