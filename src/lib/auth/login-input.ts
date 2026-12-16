import { z } from "zod";
const credentials = z.object({
  email: z.email().max(254),
  password: z.string().min(1).max(256),
}).strict();

export async function readCredentials(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded") return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4096) { await reader.cancel(); return null; }
      text += decoder.decode(value, { stream: true });
    }
    const fields = new URLSearchParams(text + decoder.decode());
    if (fields.size !== 2) return null;
    const parsed = credentials.safeParse(Object.fromEntries(fields));
    return parsed.success ? parsed.data : null;
  } finally { reader.releaseLock(); }
}
