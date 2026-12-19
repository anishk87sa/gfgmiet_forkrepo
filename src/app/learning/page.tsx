import {
  LearningProvider,
  LearningStatus,
} from "@/components/learning/provider";
import { ContinueLearning } from "@/components/learning/continue-learning";

export const metadata = { title: "Your learning" };

export default function Page() {
  return (
    <main id="main" className="container page-main">
      <h1>Your learning</h1>
      <LearningProvider>
        <LearningStatus />
        <ContinueLearning />
      </LearningProvider>
    </main>
  );
}
