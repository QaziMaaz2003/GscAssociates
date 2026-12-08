"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Send } from "lucide-react";
import { site } from "@/lib/site";

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 transition focus:border-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-700/10";

const empty = { name: "", email: "", organization: "", message: "" };

/**
 * Contact form without a backend: on submit it opens the visitor's e-mail client
 * with a pre-filled message addressed to GSC Associates.
 */
export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [error, setError] = useState("");

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!values.name.trim() || !values.message.trim() || !/^\S+@\S+\.\S+$/.test(values.email)) {
      setError("Please enter your name, a valid e-mail address, and a message.");
      return;
    }
    setError("");
    const subject = `Website inquiry from ${values.name.trim()}`;
    const body = [
      values.message.trim(),
      "",
      `Name: ${values.name.trim()}`,
      `E-mail: ${values.email.trim()}`,
      values.organization.trim() && `Organization: ${values.organization.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={submit} className="contact-form space-y-4 text-left" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">Full name *</span>
          <input name="name" value={values.name} onChange={update} maxLength={120} autoComplete="name" className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">E-mail *</span>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={update}
            maxLength={254}
            autoComplete="email"
            className={inputClass}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700">Organization</span>
        <input
          name="organization"
          value={values.organization}
          onChange={update}
          maxLength={160}
          autoComplete="organization"
          className={inputClass}
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700">Your project or question *</span>
        <textarea
          name="message"
          value={values.message}
          onChange={update}
          maxLength={4000}
          rows={4}
          className={`${inputClass} resize-y`}
        />
      </label>
      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800"
      >
        Send message
        <Send className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
      <p className="text-center text-xs text-slate-500">
        This opens your e-mail program with your message addressed to {site.email}.
      </p>
    </form>
  );
}
