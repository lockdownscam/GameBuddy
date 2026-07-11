import { useState } from "react";
import { Link } from "react-router-dom";
import Input from "../common/Input";
import Button from "../common/Button";
export default function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  return sent ? (
    <div className="rounded-xl border border-lime/30 bg-lime/10 p-4 text-sm text-lime">
      If an account exists for {email}, a reset link has been sent.
    </div>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4"
    >
      <Input
        label="Email address"
        id="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
      />
      <Button type="submit" className="w-full">
        Send reset link
      </Button>
      <Link to="/login" className="block text-center text-sm text-lime">
        Back to log in
      </Link>
    </form>
  );
}
