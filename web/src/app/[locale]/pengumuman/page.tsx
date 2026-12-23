import { PostsPage, type ContentParams } from "@/components/posts-pages";

export default function Page({ params }: ContentParams) {
  return <PostsPage params={params} collection="announcements" />;
}
