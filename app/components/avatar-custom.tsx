"use client";

import { Avatar } from "@heroui/react";

export default function AvatarCustom({
  userAvatarUrl,
}: {
  userAvatarUrl: string;
}) {
  return <Avatar radius="full" size="md" src={userAvatarUrl} />;
}
