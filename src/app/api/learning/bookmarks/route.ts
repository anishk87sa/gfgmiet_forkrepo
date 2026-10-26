import { learningMutation } from "@/lib/learning/http";
export async function POST(request: Request) {
  return learningMutation(request, "bookmarks");
}
