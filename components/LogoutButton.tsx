"use client";

import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const logout = async () => {
    await supabase.auth.signOut();

    // Navigate back to login
    router.replace("/login");
    router.refresh();
  };

  return (
    <button
      onClick={logout}
      className="px-4 py-2 bg-white text-purple-700 rounded-xl font-semibold hover:bg-purple-200 transition"
    >
      Logout
    </button>
  );
}
