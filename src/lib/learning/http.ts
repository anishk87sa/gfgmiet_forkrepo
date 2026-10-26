import { NextResponse } from "next/server";
import { getMember } from "@/lib/auth/member";
import { requireOrigin } from "@/lib/auth/mutation";
import { readJsonBody } from "@/lib/auth/json";
import {
  milestoneIds,
  resourceIds,
  validateLearningImport,
} from "./validation";
import {
  saveLearningProgress,
  saveLearningBookmark,
  importLearningState,
} from "./store";
export async function learningMutation(
  request: Request,
  kind: "progress" | "bookmarks" | "import",
) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    requireOrigin(request);
  } catch {
    return NextResponse.json(
      { message: "This request is not allowed." },
      { status: 403, headers },
    );
  }
  let member;
  try {
    member = await getMember();
  } catch {
    return NextResponse.json(
      { message: "Membership service is temporarily unavailable." },
      { status: 503, headers },
    );
  }
  if (!member)
    return NextResponse.json(
      { message: "Sign in to save learning to your account." },
      { status: 401, headers },
    );
  let body: Record<string, unknown>;
  try {
    const value = await readJsonBody(request);
    if (!value || typeof value !== "object" || Array.isArray(value))
      throw new Error("Use a valid learning request.");
    body = value as Record<string, unknown>;
    if (kind === "progress") {
      if (
        Object.keys(body).some(
          (k) => !["milestoneId", "completed"].includes(k),
        ) ||
        typeof body.milestoneId !== "string" ||
        !milestoneIds.has(body.milestoneId) ||
        typeof body.completed !== "boolean"
      )
        throw new Error("Use a published milestone and a completion value.");
    } else if (kind === "bookmarks") {
      if (
        Object.keys(body).some((k) => !["resourceId", "saved"].includes(k)) ||
        typeof body.resourceId !== "string" ||
        !resourceIds.has(body.resourceId) ||
        typeof body.saved !== "boolean"
      )
        throw new Error("Use a published resource and a saved value.");
    } else validateLearningImport(body);
  } catch (e) {
    return NextResponse.json(
      { message: e instanceof Error ? e.message : "Invalid learning request." },
      { status: 400, headers },
    );
  }
  try {
    const state =
      kind === "progress"
        ? await saveLearningProgress(
            member.id,
            body.milestoneId as string,
            body.completed as boolean,
          )
        : kind === "bookmarks"
          ? await saveLearningBookmark(
              member.id,
              body.resourceId as string,
              body.saved as boolean,
            )
          : await importLearningState(member.id, validateLearningImport(body));
    return NextResponse.json(
      { authenticated: true, state, message: "Saved to your account." },
      { headers },
    );
  } catch {
    return NextResponse.json(
      {
        message:
          "Could not save learning now. Your previous saved state is retained.",
      },
      { status: 503, headers },
    );
  }
}
