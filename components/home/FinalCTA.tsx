import { CloudImage } from "@/components/media/CloudImage";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] bg-black py-20 sm:py-28 md:py-44" aria-labelledby="cta-title">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_10%,transparent_70%)]">
          <CloudImage name="curve" sizes="100vw" />
        </div>
        <div className="absolute left-1/2 top-1/2 h-[70%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)]" />
        <div className="absolute inset-x-0 top-1/2 h-px overflow-hidden">
          <div className="animate-sweep h-px w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        </div>
        <div className="noise" />
      </div>

      <div className="container-k relative text-center">
        <Reveal>
          <p className="label-k flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-white/25" /> Let&apos;s Build <span className="h-px w-8 bg-white/25" />
          </p>
          <h2 id="cta-title" className="display-xl mx-auto mt-7 max-w-3xl text-balance text-white">
            Have a problem <span className="text-silver">worth solving?</span>
          </h2>
          <p className="lead-k mx-auto mt-6 max-w-xl text-pretty">
            Tell us what is slowing your business down. Let&apos;s explore what the right system could look like.
          </p>
          <div className="mx-auto mt-10 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-12 sm:max-w-none sm:flex-row sm:items-center">
            <Magnetic>
              <Button href="/contact" size="lg">Start a Conversation</Button>
            </Magnetic>
            <Button href="/contact#details" variant="secondary" size="lg" icon="right" className="max-sm:w-full">
              Contact Kaltrid
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
