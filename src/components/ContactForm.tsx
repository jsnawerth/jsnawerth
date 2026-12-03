"use client";

import type { FormEvent } from "react";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/data/site";

export function ContactForm({
  locale,
  copy,
}: {
  locale: Locale;
  copy: {
    name: string;
    email: string;
    message: string;
    submit: string;
    privacy: string;
  };
}) {
  const setSuccessRedirect = (event: FormEvent<HTMLFormElement>) => {
    const nextField = event.currentTarget.elements.namedItem("_next");
    if (!(nextField instanceof HTMLInputElement)) {
      throw new Error("The contact form success redirect field is missing.");
    }

    nextField.value = new URL(`/${locale}/success`, window.location.origin).toString();
  };

  return (
    <div className="contact-form-column">
      <form
        className="contact-form"
        action={`https://formsubmit.co/${siteConfig.email}`}
        method="POST"
        onSubmit={setSuccessRedirect}
      >
        <input type="hidden" name="_subject" value="New portfolio contact" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_next" value="" />
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        </div>
        <label htmlFor="contact-name">{copy.name}</label>
        <input id="contact-name" type="text" name="clientName" autoComplete="name" required />
        <label htmlFor="contact-email">{copy.email}</label>
        <input
          id="contact-email"
          type="email"
          name="clientEmail"
          autoComplete="email"
          required
        />
        <label htmlFor="contact-message">{copy.message}</label>
        <textarea id="contact-message" name="message" rows={6} required />
        <button className="button-primary contact-submit" type="submit">
          {copy.submit} <span aria-hidden="true">↗</span>
        </button>
      </form>
      <p className="form-note">{copy.privacy}</p>
    </div>
  );
}
