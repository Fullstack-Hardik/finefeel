"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const ContactForm = () => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) nextErrors.name = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      nextErrors.email = "Enter a valid email address.";
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone.trim()))
      nextErrors.phone = "Enter a valid phone number.";
    if (form.subject.trim().length < 3) nextErrors.subject = "Subject is required.";
    if (form.message.trim().length < 10)
      nextErrors.message = "Message must be at least 10 characters.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerMessage("");

    if (!validate()) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setServerMessage(data.error || "Unable to submit your inquiry. Please check your details.");
        return;
      }

      setStatus("success");
      setServerMessage(
        `${data.message} Reference ID: ${data.referenceId}. Our team will respond within 24 business hours.`
      );
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage("Network error while sending your inquiry. Please try again.");
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === "success" && (
        <div
          role="status"
          className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-3 text-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <span>{serverMessage}</span>
        </div>
      )}

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-900 flex items-start gap-3 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-mono-kicker font-bold uppercase tracking-wider text-[#162a22] mb-1.5">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="e.g. Rajesh Sharma"
            className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm text-[#162a22] focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-mono-kicker font-bold uppercase tracking-wider text-[#162a22] mb-1.5">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="name@company.com"
            className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm text-[#162a22] focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-mono-kicker font-bold uppercase tracking-wider text-[#162a22] mb-1.5">
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+91 79 7348 8163"
            className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm text-[#162a22] focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-mono-kicker font-bold uppercase tracking-wider text-[#162a22] mb-1.5">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            value={form.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
            placeholder="Distributorship / OEM / Product Inquiry"
            className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm text-[#162a22] focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-mono-kicker font-bold uppercase tracking-wider text-[#162a22] mb-1.5">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          placeholder="Tell us about your distribution region, order volume, or product inquiry..."
          className="w-full px-4 py-3 rounded-xl bg-white border border-emerald-200 text-sm text-[#162a22] focus:outline-none focus:ring-2 focus:ring-emerald-600 resize-y"
        />
        {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#f16221] text-white text-sm font-bold uppercase tracking-wider hover:scale-[1.02] active:scale-100 transition-transform duration-200 shadow-md disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Inquiry...</span>
          </>
        ) : (
          <>
            <span>Submit Inquiry</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};
