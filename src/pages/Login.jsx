import Card from "../components/common/Card";
import LoginForm from "../components/auth/LoginForm";
export default function Login() {
  return (
    <main className="grid min-h-[75vh] place-items-center px-5 py-12">
      <Card className="w-full max-w-md">
        <p className="text-sm font-bold text-lime">WELCOME BACK</p>
        <h1 className="mt-2 text-3xl font-black">Log in to your squad.</h1>
        <p className="mt-2 text-sm text-slate-400">Your teammates are waiting.</p>
        <div className="mt-7">
          <LoginForm />
        </div>
      </Card>
    </main>
  );
}
