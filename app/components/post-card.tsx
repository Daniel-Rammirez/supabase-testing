"use client";

import { Avatar, Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import Link from "next/link";
import { IconHeart, IconMessageCircle, IconRepeat } from "@tabler/icons-react";

export default function PostCard({
  fullName,
  username,
  avatar_url,
  content,
}: {
  fullName: string;
  username: string;
  avatar_url: string;
  content: string;
}) {
  return (
    <Card className="shadow-none bg-transparent hover:bg-slate-800 cursor-pointer transition border-b rounded-none border-white/20">
      <CardHeader className="justify-between">
        <div className="flex gap-2">
          <Link href={`/${username}`}>
            <Avatar radius="full" size="md" src={avatar_url} />
          </Link>
          <div className="flex flex-col gap-1 items-start justify-center">
            <h4 className="text-small font-semibold leading-none text-default-600">
              {fullName}
            </h4>
            <h5 className="text-small tracking-tight text-default-400">
              @{username}
            </h5>
          </div>
        </div>
      </CardHeader>
      <CardBody className="px-3 py-0 text-small text-white">
        <p>{content}</p>
      </CardBody>
      <CardFooter className="gap-3">
        <button
          className="hover:cursor-pointer"
          onClick={() => console.log("working")}
        >
          <IconMessageCircle className="w-4 h-4" />
        </button>
        <button className="hover:cursor-pointer">
          <IconHeart className="w-4 h-4" />
        </button>
        <button className="hover:cursor-pointer">
          <IconRepeat className="w-4 h-4" />
        </button>
      </CardFooter>
    </Card>
  );
}
