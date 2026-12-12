"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[80dvh] items-center pt-20">
      <div className="container-k py-24">
        <p className="label-k">System interruption</p>
        <h1 className="display-lg mt-6 text-white">Something went wrong.</h1>
        <p className="lead-k mt-5 max-w-lg">
          An unexpected error interrupted this page. Try reloading the view below.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-9 inline-flex h-12 items-center rounded-full bg-white px-7 text-sm font-medium text-black"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
