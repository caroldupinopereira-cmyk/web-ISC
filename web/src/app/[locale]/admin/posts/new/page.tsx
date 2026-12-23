import { Suspense } from "react";
import { AdminPostEditor, AdminLoading } from "@/components/admin-post-editor";

export default function NewPostPage({ params }: { params: Promise<{ locale: string }> }) {
  return <Suspense fallback={<AdminLoading />}><AdminPostEditor params={params} mode="new" /></Suspense>;
}
