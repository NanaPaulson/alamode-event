"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

const eventTypes = ["Wedding", "Birthday", "Graduation", "Proposal", "Other"];

export function BookingForm() {
  const searchParams = useSearchParams();
  const packageFromUrl = searchParams.get("package") || "";
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const defaultPackage = useMemo(() => packageFromUrl, [packageFromUrl]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Unable to send inquiry");
      }

      setStatus("success");
      setMessage(
        "Thank you. Your inquiry has been received and the Alamode Event team will follow up soon.",
      );
      event.currentTarget.reset();
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again or email us directly.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-[2rem] bg-white/80 p-6 shadow-luxury sm:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name" name="fullName" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" />
        <label className="grid gap-2 text-sm font-semibold text-charcoal">
          Event type
          <select
            name="eventType"
            required
            className="rounded-2xl border border-champagne/30 bg-white px-4 py-3 text-sm text-charcoal outline-none transition focus:border-champagne"
          >
            <option value="">Select an event</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <Field label="Event date" name="eventDate" type="date" />
        <Field label="Guest count" name="guestCount" />
        <Field label="Event location" name="location" placeholder="Venue, home, or city" />
        <Field
          label="Package interest"
          name="packageInterest"
          defaultValue={defaultPackage}
          placeholder="Gold Wedding, Birthday, Proposal..."
        />
      </div>

      <label className="grid gap-2 text-sm font-semibold text-charcoal">
        Tell us about the vision
        <textarea
          name="message"
          required
          rows={6}
          className="rounded-2xl border border-champagne/30 bg-white px-4 py-3 text-sm text-charcoal outline-none transition focus:border-champagne"
          placeholder="Share your date, colors, venue, budget range, inspiration, and must-have decor moments."
        />
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-charcoal px-7 py-4 text-sm font-bold uppercase tracking-[0.22em] text-ivory shadow-glow transition hover:-translate-y-0.5 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Request Quote"}
      </button>

      {message ? (
        <p className={`rounded-2xl px-4 py-3 text-sm ${status === "success" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
};

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  defaultValue,
}: FieldProps) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-charcoal">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="rounded-2xl border border-champagne/30 bg-white px-4 py-3 text-sm text-charcoal outline-none transition focus:border-champagne"
      />
    </label>
  );
}
