export default function Loading() {
  return (
    <div className="flex min-h-[75dvh] items-center justify-center pt-20" aria-label="Loading">
      <div className="flex flex-col items-center gap-4">
        <div className="h-px w-24 overflow-hidden bg-white/15">
          <div className="animate-sweep h-px w-1/2 bg-white" />
        </div>
        <span className="label-k">Calibrating</span>
      </div>
    </div>
  );
}
