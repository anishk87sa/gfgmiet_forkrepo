import { loadWorkspace } from "@/lib/workspace";
import { WorkspaceView } from "@/components/workspace/view";
export const dynamic = "force-dynamic";
export const metadata = { title: "Your profile" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ offset?: string; q?: string }>;
}) {
  return (
    <WorkspaceView data={await loadWorkspace(await searchParams, "/profile")} profile />
  );
}
