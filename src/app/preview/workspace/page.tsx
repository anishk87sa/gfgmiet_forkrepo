import { ImportPanel } from "@/components/workspace/import-panel";
import {
  LearningProvider,
  LearningStatus,
} from "@/components/learning/provider";
import { ContinueLearning } from "@/components/learning/continue-learning";
import { WorkspaceShell } from "@/components/workspace/shell";
import { notFound } from "next/navigation";
import { WorkspaceView } from "@/components/workspace/view";
import type { WorkspaceData } from "@/lib/workspace-types";
export const dynamic = "force-dynamic";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; q?: string; state?: string }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();
  const params = await searchParams;
  const data: WorkspaceData = {
    todayUtc: new Date().toISOString().slice(0, 10),
    myRank: null,
    learningSummary: null,
    sync: {
      status: "blocked",
      lastSyncedAt: null,
      nextAllowedAt: null,
      message: "Development sample. No live student data.",
    },
    member: {
      id: "development-preview",
      display_name: "Demo student",
      is_admin: params.state === "admin",
      public_visible: false,
      active: true,
    },
    link: {
      username: "demo_student",
      status: "approved",
      control_verified: true,
      email_verified: true,
    },
    stats: {
      score: 718,
      solved: 246,
      difficulty: { School: 8, Basic: 25, Easy: 117, Medium: 78, Hard: 18 },
      fetched_at: new Date().toISOString(),
      status: "ok",
      last_error: null,
    },
    history: Array.from({ length: 24 }, (_, i) => {
      const date = new Date();
      date.setUTCDate(date.getUTCDate() - 23 + i);
      return {
        day: date.toISOString().slice(0, 10),
        score: 350 + i * 16,
        solved: 131 + i * 5,
      };
    }),
    problems: [
      { title: "Two Sum", slug: "key-pair5616", difficulty: "Easy" },
      {
        title: "Reverse a Linked List",
        slug: "reverse-a-linked-list",
        difficulty: "Easy",
      },
      {
        title: "Longest Common Subsequence",
        slug: "longest-common-subsequence",
        difficulty: "Medium",
      },
      {
        title: "Merge K Sorted Lists",
        slug: "merge-k-sorted-linked-lists",
        difficulty: "Hard",
      },
    ].filter((p) =>
      p.title.toLowerCase().includes((params.q || "").toLowerCase()),
    ),
    offset: 0,
    query: params.q || "",
    dataError: false,
    historyError: false,
    problemsError: false,
  };
  if (
    params.state === "empty" ||
    params.state === "pending" ||
    params.state === "rejected"
  ) {
    data.stats = null;
    data.history = [];
    data.problems = [];
    data.link =
      params.state === "empty"
        ? null
        : {
            username: "demo_student",
            status: params.state,
            control_verified: false,
            email_verified: false,
          };
  }
  if(params.state==="connection-unavailable"){
    data.link=null;data.dataError=true;
  }
  if (params.view === "leaderboard")
    return (
      <WorkspaceShell member={data.member} active="leaderboard" preview>
        <main id="main" className="workspace-main">
          <h1>Development leaderboard frame</h1>
          <p>This local sample checks workspace navigation. The public leaderboard contains the actual shared student rankings.</p>
        </main>
      </WorkspaceShell>
    );
  if (params.view === "learning")
    return (
      <WorkspaceShell member={data.member} active="learning" preview>
        <main id="main" className="workspace-main">
          <h1>Development learning sample</h1>
          <LearningProvider>
            <LearningStatus />
            <ContinueLearning />
          </LearningProvider>
        </main>
      </WorkspaceShell>
    );
  if (params.view === "import")
    return (
      <WorkspaceShell member={data.member} active="profile" preview>
        <main id="main" className="workspace-main">
          <ImportPanel username="demo_student" verified status={null} />
        </main>
      </WorkspaceShell>
    );
  return (
    <WorkspaceView data={data} profile={params.view === "profile"} preview />
  );
}
