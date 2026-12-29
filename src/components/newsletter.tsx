"use client";

import { useState } from "react";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      className="w-full max-w-xl"
      onSubmit={(e) => {
        e.preventDefault();
        // TODO: post the address to an email provider (Klaviyo, Mailchimp, Resend).
        setSubmitted(true);
      }}
    >
      <label htmlFor="newsletter-email" className="font-display text-title">Hear about new pieces first</label>
      <div className="mt-8 flex border-b border-paper focus-within:border-b-2">
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          className="min-h-12 min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-paper/70"
        />
        <button type="submit" className="min-h-12 pl-4 font-medium">Sign up</button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm">
        {submitted && "Sign-up isn't open yet, so your address was not saved."}
      </p>
    </form>
  );
}
