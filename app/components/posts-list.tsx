import { PopulatedPostsType } from "../types/posts";
import PostCard from "./post-card";

export default function PostsList({ posts }: { posts: PopulatedPostsType[] }) {
  return (
    <>
      {posts?.map(({ id, content, user: { name, user_name, avatar_url } }) => (
        <PostCard
          avatar_url={avatar_url}
          content={content}
          key={id}
          fullName={name}
          username={user_name}
        />
      ))}
    </>
  );
}
