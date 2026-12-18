"use client";
import { useState } from "react";

export default function ApplicationForm({ jobTitle }: { jobTitle: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [fileName, setFileName] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    // Showcase: simulate submission. Wire to /api/applications when backend is enabled.
    await new Promise((r) => setTimeout(r, 800));
    setStatus("done");
    e.currentTarget.reset();
    setFileName("");
  };

  if (status === "done") {
    return (
      <div className="bg-light-surface border border-bright-green/40 rounded-lg p-8 md:p-10">
        <div className="w-12 h-12 rounded-full bg-bright-green/10 text-bright-green flex items-center justify-center mb-4">
          <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
        </div>
        <h3 className="font-headline text-headline-md text-deep-green">Application received</h3>
        <p className="mt-3 font-body text-body-md text-light-on-surface-variant max-w-prose">
          Thank you for applying for <span className="font-semibold text-light-on-surface">{jobTitle}</span>. Our team will review your application and get back to you. A confirmation email will be sent to you when the mail service is connected.
        </p>
        <button onClick={() => setStatus("idle")} className="mt-6 font-label text-label-lg text-light-primary underline underline-offset-4">Submit another application</button>
      </div>
    );
  }

  const input = "w-full rounded-md border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline outline-none focus:ring-2 focus:ring-bright-green/40 focus:border-bright-green";
  const label = "font-label text-label-lg text-light-on-surface";

  return (
    <form onSubmit={onSubmit} className="bg-light-surface border border-light-outline-variant rounded-lg p-6 md:p-8 flex flex-col gap-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="name">Full name *</label>
          <input className={input} id="name" name="name" required placeholder="Your full name" />
        </div>
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="email">Email address *</label>
          <input className={input} id="email" name="email" type="email" required placeholder="you@example.com" />
        </div>
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="phone">Phone number *</label>
          <input className={input} id="phone" name="phone" type="tel" required placeholder="+251 ..." />
        </div>
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="education">Education *</label>
          <input className={input} id="education" name="education" required placeholder="e.g. BSc in Logistics" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className={label} htmlFor="experience">Work experience *</label>
        <textarea className={input} id="experience" name="experience" required rows={4} placeholder="Summarize your relevant experience" />
      </div>
      <div className="flex flex-col gap-2">
        <label className={label} htmlFor="skills">Skills *</label>
        <textarea className={input} id="skills" name="skills" required rows={3} placeholder="Key skills (e.g. route planning, inventory, customer service)" />
      </div>
      <div className="flex flex-col gap-2">
        <label className={label} htmlFor="coverLetter">Cover letter</label>
        <textarea className={input} id="coverLetter" name="coverLetter" rows={5} placeholder="Tell us why you're a great fit..." />
      </div>
      <div className="flex flex-col gap-2">
        <label className={label} htmlFor="cv">CV / Resume * (PDF, DOC, DOCX)</label>
        <input
          id="cv"
          name="cv"
          type="file"
          required
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
          className="block w-full font-body text-body-md text-light-on-surface-variant file:mr-4 file:rounded-full file:border-0 file:bg-light-surface-container-low file:px-4 file:py-2.5 file:font-label file:text-label-lg file:text-light-primary hover:file:bg-light-surface-container"
        />
        {fileName && <p className="font-label text-label-md text-light-on-surface-variant">Selected: {fileName}</p>}
      </div>

      <div className="pt-2">
        <button type="submit" disabled={status === "loading"} className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full transition-colors font-label text-label-lg disabled:opacity-70">
          {status === "loading" ? "Submitting..." : "Submit application"}
        </button>
      </div>
    </form>
  );
}
