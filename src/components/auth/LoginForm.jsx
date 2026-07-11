import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../common/Input";
import Button from "../common/Button";
import useAuth from "../../hooks/useAuth";
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    login(email, email.split("@")[0] || "Player One");
    navigate("/dashboard");
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Input
        label="Email address"
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="you@example.com"
      />
      <Input
        label="Password"
        id="password"
        type="password"
        required
        placeholder="••••••••"
      />
      <div className="text-right">
        <Link to="/forgot-password" className="text-sm text-lime hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" className="w-full">
        Log in
      </Button>
      <p className="text-center text-sm text-slate-400">
        New here?{" "}
        <Link className="text-lime" to="/register">
          Create an account
        </Link>
      </p>
    </form>
  );
}
