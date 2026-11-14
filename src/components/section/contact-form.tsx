"use client";

import { useState, type FormEvent } from "react";

type ContactFormProps = {
  email: string;
};

type Fields = {
  name: string;
  email: string;
  message: string;
};

const emptyFields: Fields = { name: "", email: "", message: "" };

function buildMailto(to: string, fields: Fields) {
  const subject = `Portfolio message from ${fields.name.trim()}`;
  const body = `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ email }: ContactFormProps) {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function update(key: keyof Fields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setSent(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = fields.name.trim();
    const from = fields.email.trim();
    const message = fields.message.trim();

    if (!name || !from || !message) {
      setError("Add your name, email, and a message.");
      setSent(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) {
      setError("Enter a valid email so I can reply.");
      setSent(false);
      return;
    }

    setError("");
    setSent(true);
    window.setTimeout(() => {
      window.location.href = buildMailto(email, { name, email: from, message });
    }, 50);
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-md flex-col gap-3" noValidate>
      <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="contact-name">
        Name
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={fields.name}
          onChange={(event) => update("name", event.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="contact-email">
        Email
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={fields.email}
          onChange={(event) => update("email", event.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium" htmlFor="contact-message">
        Message
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          className="resize-y rounded-lg border border-border bg-background px-3 py-2 text-sm font-normal text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {sent ? (
        <p className="text-sm text-muted-foreground" role="status">
          Your email app is opening with this message. Send it there and it comes to {email}.
        </p>
      ) : null}
      <button
        type="submit"
        className="inline-flex w-fit items-center rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Send message
      </button>
    </form>
  );
}
