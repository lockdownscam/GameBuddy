import { useState } from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
const options = [
  {
    id: "notifications",
    label: "Match notifications",
    text: "Tell me when a compatible player appears.",
  },
  {
    id: "online",
    label: "Show online status",
    text: "Let teammates see when I am ready to play.",
  },
];
export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    online: true,
    dark: true,
  });
  return (
    <main className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="text-4xl font-black">Settings</h1>
      <Card className="mt-8">
        <h2 className="font-bold">Preferences</h2>
        <div className="mt-5 space-y-5">
          {options.map((o) => (
            <label
              key={o.id}
              className="flex cursor-pointer items-start justify-between gap-4"
            >
              <span>
                <span className="block font-medium">{o.label}</span>
                <span className="text-sm text-slate-400">{o.text}</span>
              </span>
              <input
                type="checkbox"
                checked={settings[o.id]}
                onChange={(e) => setSettings({ ...settings, [o.id]: e.target.checked })}
                className="mt-1 h-4 w-4 accent-lime"
              />
            </label>
          ))}
        </div>
      </Card>
      <Card className="mt-4">
        <h2 className="font-bold">Theme preference</h2>
        <div className="mt-4 flex gap-3">
          <Button
            onClick={() => setSettings({ ...settings, dark: true })}
            variant={settings.dark ? "primary" : "secondary"}
          >
            Dark
          </Button>
          <Button
            onClick={() => setSettings({ ...settings, dark: false })}
            variant={!settings.dark ? "primary" : "secondary"}
          >
            Light
          </Button>
        </div>
      </Card>
    </main>
  );
}
