import Button from "../components/common/Button";
export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center px-5 text-center">
      <div>
        <p className="text-7xl font-black text-lime">404</p>
        <h1 className="mt-3 text-3xl font-black">This lobby doesn’t exist.</h1>
        <p className="mt-3 text-slate-400">Let’s get you back to familiar territory.</p>
        <Button className="mt-7" to="/">
          Back home
        </Button>
      </div>
    </main>
  );
}
