import { useEffect, useState } from "react";
import { LifeBuoy } from "lucide-react";
import { api } from "./services/api";

export default function App() {
  const [status, setStatus] = useState("Checking connection…");
  async function check() {
    setStatus("Checking connection…");
    try {
      await api.get("/health/live");
      try {
        await api.get("/health/ready");
        setStatus("API and database connected.");
      } catch {
        setStatus("API connected. Database unavailable.");
      }
    } catch {
      setStatus("API unavailable. Start the backend and retry.");
    }
  }
  useEffect(() => {
    check();
  }, []);
  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <LifeBuoy aria-hidden="true" className="mb-6 text-blue-600" size={40} />
      <p className="text-sm font-semibold text-blue-700">
        PHASE 1 · PROJECT FOUNDATION
      </p>
      <h1 className="mt-3 text-4xl font-bold">ResolveHub</h1>
      <p className="mt-4 text-slate-600">
        IT service desk management. The application foundation is ready for
        development.
      </p>
      <section
        className="mt-8 rounded-xl border border-slate-200 bg-white p-6"
        aria-label="Connection status"
      >
        <p role="status">{status}</p>
        <button
          onClick={check}
          className="mt-4 rounded-md bg-blue-700 px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Check connection
        </button>
      </section>
    </main>
  );
}
