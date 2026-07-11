import { useState } from "react";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import Card from "../components/common/Card";
import useAuth from "../hooks/useAuth";
export default function Profile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: "Competitive player looking for a regular evening squad.",
  });
  const [saved, setSaved] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-black">Your profile</h1>
      <Card className="mt-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            login(form.email, form.name);
            setSaved(true);
          }}
          className="space-y-4"
        >
          <Input
            label="Gamer tag"
            id="name"
            name="name"
            value={form.name}
            onChange={update}
          />
          <Input
            label="Email"
            id="email"
            name="email"
            value={form.email}
            onChange={update}
          />
          <label className="block text-sm font-medium">
            Bio
            <textarea
              name="bio"
              value={form.bio}
              onChange={update}
              className="mt-2 min-h-28 w-full rounded-xl border border-line bg-ink p-4 outline-none focus:border-lime"
            />
          </label>
          {saved && <p className="text-sm text-lime">Profile saved.</p>}
          <Button type="submit">Save changes</Button>
        </form>
      </Card>
    </main>
  );
}
