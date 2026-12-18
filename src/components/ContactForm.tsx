"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 700));
    setStatus("done");
    e.currentTarget.reset();
  };

  if (status === "done") {
    return (
      <div className="bg-light-surface border border-bright-green/40 rounded-lg p-8">
        <div className="w-12 h-12 rounded-full bg-bright-green/10 text-bright-green flex items-center justify-center mb-4">
          <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
        </div>
        <h3 className="font-headline text-headline-md text-deep-green">Message sent</h3>
        <p className="mt-3 font-body text-body-md text-light-on-surface-variant">Thanks for reaching out. We&apos;ll get back to you soon. (In the live version this is saved and emailed to the admin.)</p>
        <button onClick={() => setStatus("idle")} className="mt-6 font-label text-label-lg text-light-primary underline underline-offset-4">Send another message</button>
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
          <input className={input} id="name" name="name" required placeholder="Your name" />
        </div>
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="email">Email *</label>
          <input className={input} id="email" name="email" type="email" required placeholder="you@example.com" />
        </div>
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="phone">Phone</label>
          <input className={input} id="phone" name="phone" type="tel" placeholder="+251 ..." />
        </div>
        <div className="flex flex-col gap-2">
          <label className={label} htmlFor="subject">Subject *</label>
          <input className={input} id="subject" name="subject" required placeholder="How can we help?" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className={label} htmlFor="message">Message *</label>
        <textarea className={input} id="message" name="message" required rows={6} placeholder="Write your message..." />
      </div>
      <div>
        <button type="submit" disabled={status === "loading"} className="inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-gutter-lg py-3 rounded-full transition-colors font-label text-label-lg disabled:opacity-70">
          {status === "loading" ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}
