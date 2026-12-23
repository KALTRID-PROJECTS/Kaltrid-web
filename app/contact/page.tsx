import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Kaltrid Technologies what is slowing your business down. Start a conversation about custom software, automation, commerce or AI systems.",
  alternates: { canonical: "/contact" },
};

const steps = [
  { k: "01", t: "We read every detail", d: "No automated sales pitches. Your enquiry is reviewed directly to understand the real operational context." },
  { k: "02", t: "Focused discovery conversation", d: "We follow up via your preferred channel to clarify how your workflows run today." },
  { k: "03", t: "Clear technical recommendation", d: "You receive a plain-language perspective on what needs to be engineered, integrated or automated." },
];

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ requirement?: string }> }) {
  const { requirement } = await searchParams;
  const { email, phone, whatsapp, address } = site.contact;
  const hasDirect = Boolean(email || phone || whatsapp || address);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHeader
        label="Contact"
        title={
          <>
            Have a problem <span className="text-silver">worth solving?</span>
          </>
        }
        lead="Tell us what is slowing your business down. We'll review how your operations currently work and explore what the right system could look like."
      />

      <section className="py-20 md:py-28">
        <div className="container-k grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm defaultRequirement={requirement || ""} />
          </div>

          <aside id="details" className="space-y-12 lg:col-span-5 lg:pl-6">
            <div>
              <p className="label-k mb-6">What happens next</p>
              <ol className="space-y-0">
                {steps.map((s) => (
                  <li key={s.k} className="grid grid-cols-[2.75rem_1fr] gap-2 border-t border-white/[0.08] py-5 last:border-b">
                    <span className="font-mono text-xs text-grey pt-0.5">{s.k}</span>
                    <div>
                      <h2 className="text-base font-medium text-white">{s.t}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-grey">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="border border-white/[0.08] bg-graphite/40 p-6 md:p-8">
              <p className="label-k mb-4">Direct details</p>
              {hasDirect ? (
                <dl className="space-y-4 text-sm">
                  {email && (
                    <div>
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-grey">Email</dt>
                      <dd className="mt-1">
                        <a href={`mailto:${email}`} className="text-white hover:underline">
                          {email}
                        </a>
                      </dd>
                    </div>
                  )}
                  {phone && (
                    <div>
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-grey">Phone</dt>
                      <dd className="mt-1">
                        <a href={`tel:${phone.replace(/\s+/g, "")}`} className="text-white hover:underline">
                          {phone}
                        </a>
                      </dd>
                    </div>
                  )}
                  {whatsapp && (
                    <div>
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-grey">WhatsApp</dt>
                      <dd className="mt-1">
                        <a
                          href={`https://wa.me/${whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white hover:underline"
                        >
                          Message on WhatsApp ↗
                        </a>
                      </dd>
                    </div>
                  )}
                  {address && (
                    <div>
                      <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-grey">Location</dt>
                      <dd className="mt-1 text-white/80">{address}</dd>
                    </div>
                  )}
                </dl>
              ) : (
                <p className="text-sm leading-relaxed text-grey">
                  Use the project enquiry form on this page to reach the Kaltrid Technologies team directly. We respond
                  via your chosen contact method.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
