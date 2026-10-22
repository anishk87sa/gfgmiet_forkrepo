import { loadWorkspace } from "@/lib/workspace";
import { WorkspaceView } from "@/components/workspace/view";
export const dynamic = "force-dynamic";
export const metadata = { title: "Your dashboard" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    offset?: string;
    q?: string;
    saved?: string;
    error?: string;
  }>;
}) {
  return <WorkspaceView data={await loadWorkspace(await searchParams)} />;
}
