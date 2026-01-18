"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

type ActionState = { success: boolean } | null;

export const addPost = async (
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> => {
  const content = formData.get("content")?.toString();

  if (!content) return { success: false };

  const supabase = await createServerSupabaseClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { success: false };

  await supabase.from("posts").insert({ content, user_id: user.id });

  revalidatePath("/");
  return { success: true };
};
