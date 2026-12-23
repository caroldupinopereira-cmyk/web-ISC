import { Suspense } from "react";
import { AdminPostEditor, AdminLoading } from "@/components/admin-post-editor";

export default function DeletePostPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  return <Suspense fallback={<AdminLoading />}><AdminPostEditor params={params} mode="delete" /></Suspense>;
}
