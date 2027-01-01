"use client";

import { useState } from "react";

export default function SyncRecipesButton() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [pullRequestUrl, setPullRequestUrl] = useState<string | null>(null);

  async function runSync() {
    setBusy(true);
    setMessage("");
    setPullRequestUrl(null);
    try {
      const response = await fetch("/api/admin/recipe-github-sync", { method: "POST", headers: { Accept: "application/json" } });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not process the next recipe sync event.");
      if (result.pullRequestUrl) { setMessage("Draft pull request opened."); setPullRequestUrl(result.pullRequestUrl); }
      else setMessage(result.message || "No pending recipe sync events.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Recipe sync failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <button type="button" onClick={runSync} disabled={busy} className="recipe-magnetic relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-orange-300 px-5 py-3 font-semibold text-orange-800 transition hover:bg-orange-50 disabled:cursor-wait disabled:opacity-60">
        {busy ? <span className="flex flex-col items-center gap-1"><span>Processing…</span><span aria-hidden="true" className="recipe-progress-track h-1 w-28 rounded-full bg-orange-100" /></span> : "Process next GitHub sync"}
      </button>
      {message && <p role="status" className="max-w-xs text-xs text-gray-600">{message}{pullRequestUrl && <> <a href={pullRequestUrl} target="_blank" rel="noreferrer" className="underline">Review PR</a></>}</p>}
    </div>
  );
}
