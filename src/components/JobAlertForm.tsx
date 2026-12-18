"use client";
import { useState } from "react";

export default function JobAlertForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    // Showcase: simulate submission. Wire to /api/job-alerts when backend is enabled.
    await new Promise((r) => setTimeout(r, 600));
    setStatus("done");
    setEmail("");
  };

  if (status === "done") {
    return (
      <div className="bg-white/10 border border-bright-green/40 rounded-md p-gutter-lg">
        <p className="font-headline text-headline-md text-white">You&apos;re on the list.</p>
        <p className="mt-2 font-body text-body-md text-silver">We&apos;ll email you when a new role opens at Binco.</p>
        <button onClick={() => setStatus("idle")} className="mt-4 font-label text-label-lg text-white underline underline-offset-4">Add another email</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3">
      <label className="sr-only" htmlFor="job-alert-email">Email address</label>
      <input
        id="job-alert-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="flex-1 rounded-full px-5 py-3 bg-white text-light-on-surface font-body text-body-md placeholder:text-light-outline outline-none focus:ring-2 focus:ring-bright-green"
      />
      <button type="submit" disabled={status === "loading"} className="inline-flex items-center justify-center bg-red-accent hover:bg-[#c20510] text-white px-gutter-lg py-3 rounded-full transition-colors font-label text-label-lg disabled:opacity-70">
        {status === "loading" ? "Signing up..." : "Notify me"}
      </button>
    </form>
  );
}
