import { requireMember } from "@/lib/auth/member";
import { WorkspaceShell } from "@/components/workspace/shell";
import {
  LearningProvider,
  LearningStatus,
} from "@/components/learning/provider";
import { ContinueLearning } from "@/components/learning/continue-learning";
export const metadata = { title: "Your learning" };
export default async function Page() {
  const member = await requireMember("/learning");
  return (
    <WorkspaceShell member={member} active="learning">
      <main id="main" className="learning-workspace">
        <span className="eyebrow">ONE STEP AT A TIME</span>
        <h1>Pick up where you left off.</h1>
        <p>
          Your own pace. Your own progress. Saved privately to your MIET
          account.
        </p>
        <LearningProvider>
          <LearningStatus />
          <ContinueLearning />
        </LearningProvider>
      </main>
    </WorkspaceShell>
  );
}
