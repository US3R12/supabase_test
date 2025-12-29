"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import LogoutButton from "@/components/LogoutButton";

export default function HomeClient() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadProfile = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/login");
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("name")
        .eq("id", session.user.id)
        .single();

      if (mounted) {
        setName(profile?.name ?? "User");
        setLoading(false);
      }
    };

    loadProfile();

    return () => {
      mounted = false;
    };
  }, [router]);

  
  if (loading) return null;

  return (
    <header className="w-full flex items-center justify-between bg-purple-700 shadow px-6 py-4 mt-2 rounded-xl">
      <p className="text-lg text-white">
        Welcome{" "}
        <span className="text-2xl font-bold text-purple-200">
          {name} 
        </span>
      </p>

      <LogoutButton />
    </header>
  );
}
