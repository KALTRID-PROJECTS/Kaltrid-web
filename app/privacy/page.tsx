import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Kaltrid Technologies collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        label="Legal"
        title="Privacy Policy"
        lead="How we handle the information you share with Kaltrid Technologies."
      />
      <section className="py-16 md:py-24">
        <div className="container-k max-w-3xl space-y-10 text-[0.95rem] leading-relaxed text-white/75">
          <div>
            <h2 className="text-xl font-medium text-white">1. Information we collect</h2>
            <p className="mt-3">
              When you submit a project enquiry through our contact form, we collect only the details you choose to
              provide — your name, business name, email address, contact number, requirement type, project description,
              optional budget range and preferred contact method.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">2. How we use your information</h2>
            <p className="mt-3">
              We use the information strictly to review your enquiry, respond to you using your preferred contact method
              and discuss potential systems engineering work. We do not sell, rent or trade your personal information.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">3. Storage &amp; security</h2>
            <p className="mt-3">
              Enquiry records are stored securely in access-controlled infrastructure. We retain enquiry information only
              for as long as needed to communicate with you or comply with applicable obligations.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">4. Cookies &amp; tracking</h2>
            <p className="mt-3">
              This website does not run third-party advertising trackers. Essential cookies may be used strictly for core
              functionality and security.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-medium text-white">5. Your rights</h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of the enquiry details you have submitted at any time
              by contacting us via the Contact page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
