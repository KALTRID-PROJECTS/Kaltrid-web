import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Kaltrid Technologies website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        label="Legal"
        title="Terms of Use"
        lead="Terms governing access to and use of the Kaltrid Technologies website."
      />
      <section className="py-16 md:py-24">
        <div className="container-k max-w-3xl space-y-10 text-[0.95rem] leading-relaxed text-white/75">
          <div>
            <h2 className="text-xl font-medium text-white">1. Website content</h2>
            <p className="mt-3">
              The information published on this website describes the capabilities and approach of Kaltrid Technologies
              for general informational purposes. Nothing on this site constitutes a binding proposal or service
              agreement. Specific project scopes, deliverables and commercial terms are agreed in writing prior to work
              commencing.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">2. Intellectual property</h2>
            <p className="mt-3">
              The Kaltrid Technologies name, K symbol, wordmark, “Calibrated Flow” signature, visual assets and original
              written copy on this website belong to Kaltrid Technologies and may not be reproduced or modified without
              prior written permission.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">3. Enquiries</h2>
            <p className="mt-3">
              Submitting an enquiry through our contact form initiates a conversation only and does not create a
              client-agency or confidential obligation until mutually agreed in writing.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">4. Changes</h2>
            <p className="mt-3">
              We may update these terms periodically to reflect operational or legal requirements. Continued use of the
              website indicates acceptance of the current version.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
