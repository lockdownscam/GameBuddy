import Card from "../components/common/Card";
import RegisterForm from "../components/auth/RegisterForm";
export default function Register() {
  return (
    <main className="grid min-h-[75vh] place-items-center px-5 py-12">
      <Card className="w-full max-w-md">
        <p className="text-sm font-bold text-lime">JOIN GAME BUDDY</p>
        <h1 className="mt-2 text-3xl font-black">Find your next squad.</h1>
        <p className="mt-2 text-sm text-slate-400">
          Create your free profile in a minute.
        </p>
        <div className="mt-7">
          <RegisterForm />
        </div>
      </Card>
    </main>
  );
}
