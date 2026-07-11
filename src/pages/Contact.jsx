import { useState } from "react";
import Card from "../components/common/Card";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <main className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-sm font-bold text-lime">CONTACT</p>
      <h1 className="mt-2 text-4xl font-black">We’re here to help.</h1>
      <Card className="mt-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-4"
        >
          <Input label="Name" id="contact-name" required placeholder="Your name" />
          <Input
            label="Email"
            id="contact-email"
            type="email"
            required
            placeholder="you@example.com"
          />
          <label className="block text-sm font-medium">
            Message
            <textarea
              required
              className="mt-2 min-h-32 w-full rounded-xl border border-line bg-ink p-4 outline-none focus:border-lime"
              placeholder="How can we help?"
            />
          </label>
          {sent && (
            <p className="text-sm text-lime">Thanks! Your message has been sent.</p>
          )}
          <Button type="submit">Send message</Button>
        </form>
      </Card>
    </main>
  );
}
