export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-6">
      <div className="text-center">
        <p className="text-sm font-bold text-[#E53935]">404</p>
        <h1 className="mt-2 text-3xl font-black text-slate-900">Page not found</h1>
        <a href="/" className="inline-block mt-6 rounded-xl bg-[#E53935] px-5 py-3 text-sm font-bold text-white">Back home</a>
      </div>
    </div>
  );
}
