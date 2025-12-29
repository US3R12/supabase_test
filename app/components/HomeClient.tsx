"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import LogoutButton from "@/components/LogoutButton";

export default function HomeClient() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        setEmail(data.session.user.email ?? null);
      }
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="w-full bg-white p-4 rounded-xl shadow">
        <p className="text-gray-500">Checking session…</p>
      </div>
    );
  }

  if (!email) {
    return (
      <div className="w-full bg-white p-4 rounded-xl shadow">
        <p className="text-red-500">Not logged in</p>
      </div>
    );
  }

  return (
    <header className="w-full flex items-center justify-between bg-purple-700 shadow px-6 py-4 mt-2 rounded-xl p-20">
      {/* Left: Welcome */}
      <div>
        <p className="text-xl text-white">Welcome <span className="font-bold text-purple-200">{email}</span></p>

      </div>

      {/* Right: Logout */}
      <LogoutButton />
    </header>
  );
}
