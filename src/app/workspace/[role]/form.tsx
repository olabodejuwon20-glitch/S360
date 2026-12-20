"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { command } from "@/lib/learning";
import type { z } from "zod";
import { save } from "./actions";

type Operation = z.infer<typeof command>["op"];

export function LearningForm({ org, op, children, label, draftOnly, editing }: {
  org: string; op: Operation; children: ReactNode; label: string; draftOnly?: boolean; editing?: boolean;
}) {
  const locked = useRef(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string }>();
  const authoring = op === "lesson" || op === "activity";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form, (event.nativeEvent as SubmitEvent).submitter);
    fields.set("op", op);
    locked.current = true;
    setBusy(true);
    setResult(undefined);
    try {
      const response = await save(org, fields);
      setResult(response);
      if (response.ok && !editing) form.reset();
    } catch {
      setResult({ ok: false, message: "Connection interrupted. Your entries are still here. Check your saved work before retrying." });
    } finally {
      locked.current = false;
      setBusy(false);
    }
  }

  return <form onSubmit={submit} aria-busy={busy}>
    <fieldset disabled={busy} className="learning-fields">
      {children}
      <div className="form-actions">
        {authoring && <Button type="submit" name="publish" value="no" className="secondary">Save draft</Button>}
        {!draftOnly && <Button type="submit" name="publish" value="yes">{label}</Button>}
      </div>
    </fieldset>
    {draftOnly && <p>Publish the lesson first to release this activity.</p>}
    {busy && <p role="status">Saving…</p>}
    {result && <p role={result.ok ? "status" : "alert"}>{result.message}</p>}
  </form>;
}
