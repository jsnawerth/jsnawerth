"use client";

import type { FormEvent } from "react";

export function ContactForm() {
  const setSuccessRedirect = (event: FormEvent<HTMLFormElement>) => {
    const nextField = event.currentTarget.elements.namedItem("_next");

    if (!(nextField instanceof HTMLInputElement)) {
      throw new Error("The contact form success redirect field is missing.");
    }

    nextField.value = new URL("/success", window.location.origin).toString();
  };

  return (
    <form
      id="form-contact"
      action="https://formsubmit.co/infoempower.nawerth@gmail.com"
      method="POST"
      onSubmit={setSuccessRedirect}
    >
      <input type="hidden" name="_subject" value="New submission!" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" style={{ display: "none" }} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value="" />
      <label htmlFor="name">Name: </label>
      <input id="name" type="text" name="clientName" required placeholder="Your Name" />
      <br />
      <label htmlFor="email">Email: </label>
      <input id="email" type="email" name="clientEmail" required placeholder="Your Email" />
      <br />
      <label htmlFor="text-area">Your request: </label>
      <textarea name="message" id="text-area" rows={10} required />
      <button id="form-btn" type="submit">
        <span>Submit</span>
      </button>
    </form>
  );
}
