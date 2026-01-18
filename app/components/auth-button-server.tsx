import { createServerSupabaseClient } from "@/lib/supabase/server";
import { AuthButton } from "./auth-button";

export async function AuthButtonServer() {
  const supabase = await createServerSupabaseClient();

   const { data: { user } } = await supabase.auth.getUser()  

  return <AuthButton user={user} />;
}
