export default function Loading() {
  return (
    <div className="min-h-screen grid place-items-center bg-slate-950 text-white">
      <div className="flex flex-col items-center gap-5">
        <div className="h-16 w-16 rounded-full border-4 border-white/15 border-t-gold-300 animate-spin" />
        <div className="text-center">
          <p className="font-display text-3xl text-gold-200">Trinetra Clinic</p>
          <p className="mt-2 text-sm text-white/60">Preparing a premium wellness experience</p>
        </div>
      </div>
    </div>
  );
}

