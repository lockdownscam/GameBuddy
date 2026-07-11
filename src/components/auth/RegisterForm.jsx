import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../common/Input";
import Button from "../common/Button";
import useAuth from "../../hooks/useAuth";
export default function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "" });
  const { login } = useAuth();
  const navigate = useNavigate();
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    login(form.email, form.name);
    navigate("/dashboard");
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <Input
        label="Gamer tag"
        id="name"
        name="name"
        value={form.name}
        onChange={update}
        required
        placeholder="Your name"
      />
      <Input
        label="Email address"
        id="email"
        name="email"
        type="email"
        value={form.email}
        onChange={update}
        required
        placeholder="you@example.com"
      />
      <Input
        label="Password"
        id="password"
        type="password"
        required
        placeholder="Create a password"
      />
      <Button type="submit" className="w-full">
        Create account
      </Button>
      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link className="text-lime" to="/login">
          Log in
        </Link>
      </p>
    </form>
  );
}
