import { test, expect } from "vitest";
import { readJsonBody } from "@/lib/auth/json";
test("JSON input rejects both declared and streamed oversize without trusting content-length", async () => {
  for (const headers of [
    { "content-type": "application/json", "content-length": "999" },
    { "content-type": "application/json" },
  ]) {
    const r = new Request("https://local.test", {
      method: "POST",
      headers: new Headers(headers as Record<string, string>),
      body: '{"data":"' + "x".repeat(200) + '"}',
    });
    await expect(readJsonBody(r, 100)).rejects.toThrow(/large/i);
  }
});
test("JSON input requires valid JSON and a JSON content type", async () => {
  await expect(
    readJsonBody(
      new Request("https://local.test", {
        method: "POST",
        body: "not json",
        headers: { "content-type": "application/json" },
      }),
    ),
  ).rejects.toThrow(/JSON/i);
  expect(
    await readJsonBody(
      new Request("https://local.test", {
        method: "POST",
        body: '{"ok":true}',
        headers: { "content-type": "application/json" },
      }),
    ),
  ).toEqual({ ok: true });
});
