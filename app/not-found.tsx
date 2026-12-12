import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82dvh] items-center overflow-hidden pt-20">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-k relative py-24">
        <p className="label-k">Error 404</p>
        <h1 className="display-xl mt-6 text-white">
          Page not <span className="text-silver">found.</span>
        </h1>
        <p className="lead-k mt-6 max-w-lg">
          The page you are looking for does not exist or has moved. Return to the main site to explore how Kaltrid
          engineers connected business systems.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" size="lg" icon="right">
            Return Home
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact Kaltrid
          </Button>
        </div>
      </div>
    </section>
  );
}
