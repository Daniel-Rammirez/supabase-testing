import { createServerSupabaseClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { AuthButtonServer } from "./components/auth-button-server";
import PostsList from "./components/posts-list";
import { ComposePost } from "./components/compose-post";

export default async function Home() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/login");
  }

  const { data: posts } = await supabase
    .from("posts")
    .select("*, user: users(*)")
    .order("created_at", { ascending: false });

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-black">
      <AuthButtonServer />
      <section className="max-w-150 mx-auto w-full border-l border-r border-white/20 min-h-screen">
        <ComposePost userAvatarUrl={session.user.user_metadata.avatar_url} />
        <PostsList posts={posts ?? []} />
      </section>
    </main>
  );
}
