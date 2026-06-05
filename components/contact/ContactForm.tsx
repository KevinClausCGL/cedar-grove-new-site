"use client";

import { Button } from "@/components/ui/Button";
import { useState } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

type FieldErrors = Record<string, string>;

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setMessage(data.message ?? "Something went wrong. Please try again.");
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        return;
      }

      setStatus("success");
      setMessage(data.message);
      setForm(initialForm);
    } catch {
      setStatus("error");
      setMessage("Unable to send your message. Please check your connection and try again.");
    }
  };

  return (
    <div className="card">
      <h2 className="font-display text-2xl font-semibold text-forest">
        Send us a message
      </h2>
      <p className="mt-2 text-sm text-cedar-600">
        Fill out the form below and we&apos;ll be in touch shortly.
      </p>

      {status === "success" && (
        <div
          role="status"
          className="mt-6 rounded-lg border border-cedar-300/60 bg-cedar-50 px-4 py-4 text-sm text-forest"
        >
          <p className="font-semibold">Message sent!</p>
          <p className="mt-1 text-cedar-700">{message}</p>
        </div>
      )}

      {status === "error" && message && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-bark/30 bg-cream-muted px-4 py-4 text-sm text-bark"
        >
          <p className="font-semibold">Unable to send</p>
          <p className="mt-1">{message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        <div>
          <label htmlFor="name" className="form-label">
            Name <span className="text-bark">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            disabled={status === "loading"}
            className={`form-input ${fieldErrors.name ? "form-input-error" : ""}`}
            placeholder="Your full name"
          />
          {fieldErrors.name && (
            <p className="form-error" role="alert">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="form-label">
            Email <span className="text-bark">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            disabled={status === "loading"}
            className={`form-input ${fieldErrors.email ? "form-input-error" : ""}`}
            placeholder="you@example.com"
          />
          {fieldErrors.email && (
            <p className="form-error" role="alert">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="form-label">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            disabled={status === "loading"}
            className={`form-input ${fieldErrors.phone ? "form-input-error" : ""}`}
            placeholder="(740) 555-1234"
          />
          {fieldErrors.phone && (
            <p className="form-error" role="alert">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="form-label">
            Message <span className="text-bark">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={handleChange}
            disabled={status === "loading"}
            className={`form-input resize-y min-h-[120px] ${fieldErrors.message ? "form-input-error" : ""}`}
            placeholder="Tell us about your stay, event, or questions..."
          />
          {fieldErrors.message && (
            <p className="form-error" role="alert">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full sm:w-auto"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending…" : "Submit"}
        </Button>
      </form>
    </div>
  );
}
