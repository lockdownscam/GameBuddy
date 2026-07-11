import Card from "../components/common/Card";
import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";
export default function ForgotPassword() {
  return (
    <main className="grid min-h-[75vh] place-items-center px-5 py-12">
      <Card className="w-full max-w-md">
        <p className="text-sm font-bold text-lime">ACCOUNT RECOVERY</p>
        <h1 className="mt-2 text-3xl font-black">Reset your password.</h1>
        <p className="mt-2 text-sm text-slate-400">We’ll email you a reset link.</p>
        <div className="mt-7">
          <ForgotPasswordForm />
        </div>
      </Card>
    </main>
  );
}
