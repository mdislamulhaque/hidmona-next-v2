'use client';

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-6">
      <div className="max-w-md text-center">
        <h2 className="text-2xl font-black text-slate-900">Something went wrong</h2>
        <p className="mt-2 text-slate-500">Please try again.</p>
        <button onClick={reset} className="mt-6 rounded-xl bg-[#E53935] px-5 py-3 text-sm font-bold text-white">
          Try again
        </button>
      </div>
    </div>
  );
}
