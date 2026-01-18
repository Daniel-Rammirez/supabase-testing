"use client";

import { useActionState, useEffect, useRef } from "react";
import { addPost } from "../actions/posts";
import AvatarCustom from "./avatar-custom";

export function ComposePost({ userAvatarUrl }: { userAvatarUrl: string }) {
  const [state, formAction, isPending] = useActionState(addPost, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex flex-row space-x-4 p-4 border-b border-white/20"
    >
      <AvatarCustom userAvatarUrl={userAvatarUrl} />
      <div className="flex flex-1 flex-col gap-4">
        <textarea
          name="content"
          rows={4}
          className="w-full text-xl bg-black placeholder-gray-500 p-2"
          placeholder="What is happening?!"
        ></textarea>
        <button
          type="submit"
          className="bg-sky-500 text-sm font-bold rounded-full px-5 py-2 self-end cursor-pointer"
          disabled={isPending}
        >
          {isPending ? "Posting..." : "Post"}
        </button>
      </div>
    </form>
  );
}
