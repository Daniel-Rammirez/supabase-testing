"use client";

import { createClientSupabaseClient } from "@/lib/supabase/clienteServer";
import { Button } from '@heroui/button';
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { GitHubIcon } from "../icons";


export function AuthButton({user}: {user: User | null}) {
  const supabase = createClientSupabaseClient();
  const router = useRouter();

  const handleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: "http://localhost:3000/auth/callback",
      },
    });
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <header className="absolute top-5 right-5">
      {!user ? (<button
        type="button"
        className="text-white bg-[#0f1419] hover:bg-[#0f1419]/90 focus:ring-4 focus:outline-none focus:ring-[#0f1419]/50 box-border border border-transparent font-medium leading-5 rounded-base text-sm px-4 py-2.5 text-center inline-flex items-center dark:hover:bg-[#24292F] dark:focus:ring-[#24292F]/55"
        onClick={handleSignIn}
      >
        <GitHubIcon/>
        Sign in with Github
      </button>) :
      <Button onClick={handleSignOut}>Sign Out</Button>}
    </header>
  );
}
