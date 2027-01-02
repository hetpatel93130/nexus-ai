import { resolveRequestIdentity } from "@/lib/server/usage/RequestIdentity";
import { AdmissionError } from "@/lib/server/usage/UsagePolicy";
import { readBoundedBody } from "@/lib/server/chat/readBoundedBody";
import { designPrompt, preventBurst } from "@/lib/server/chat/masterPrompt";
import { canDesign, MAX_DRAFT } from "@/lib/chat/masterPrompt";

export const runtime = "nodejs";
export async function POST(request: Request) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  try {
    if (
      request.headers.get("sec-fetch-site") === "cross-site" ||
      (request.headers.has("origin") && request.headers.get("origin") !== new URL(request.url).origin)
    )
      throw new AdmissionError(403, "Open Nexus to design your prompt.");
    if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
      throw new AdmissionError(415, "Expected JSON.");
    const bytes = await readBoundedBody(request, 40000);
    let draft: unknown;
    try {
      draft = JSON.parse(new TextDecoder().decode(bytes))?.draft;
    } catch {
      throw new AdmissionError(400, "Invalid draft.");
    }
    if (typeof draft !== "string" || draft.length > MAX_DRAFT || !canDesign(draft))
      throw new AdmissionError(400, "Use at least 9 words and at most 6,000 characters.");
    const identity = await resolveRequestIdentity(request);
    if (identity.cookie) headers.set("Set-Cookie", identity.cookie);
    await preventBurst(identity);
    const prompt = await designPrompt(draft, request.signal);
    return Response.json({ prompt }, { headers });
  } catch (error) {
    const status = error instanceof AdmissionError ? error.status : 503;
    return Response.json(
      {
        error:
          status === 429
            ? "Please wait a minute and try again."
            : "Couldn’t design your prompt. Your original is safe.",
      },
      { status, headers },
    );
  }
}
