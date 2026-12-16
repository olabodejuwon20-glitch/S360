import "server-only";
import { z } from "zod";
import { isLoopbackOrigin, isPublicKey } from "./local-target";

const origin = z.string().refine(isLoopbackOrigin);
const config = z.object({ APP_ORIGIN: origin, SUPABASE_URL: origin, SUPABASE_PUBLIC_KEY: z.string().refine(isPublicKey) });

export function localConfig() {
  const result = config.safeParse(process.env);
  if (!result.success) throw new Error("Local configuration is invalid. Run pnpm local:setup against the local stack.");
  return result.data;
}
