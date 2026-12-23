import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogoFull } from "@/components/brand/Logo";
import { nav, site } from "@/lib/site";
import { solutions, industries } from "@/lib/content";
import { locations } from "@/lib/locations";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = site.social.filter((s) => s.href);
  const { email, phone, address } = site.contact;

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-black">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
      <div className="container-k py-16 pb-[max(4rem,env(safe-area-inset-bottom))] md:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Link href="/" aria-label={`${site.name} — home`} className="inline-block">
              <LogoFull className="w-[132px]" />
            </Link>
            <p className="mt-7 max-w-xs text-sm leading-[1.75] text-grey">
              We identify real operational problems and engineer the digital systems required to solve them —
              precisely, structurally and with purpose.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-white"
            >
              <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">
                Start a conversation
              </span>
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-10 lg:col-span-8">
            <FooterCol title="Navigate">
              {nav.map((n) => (
                <FooterLink key={n.href} href={n.href}>
                  {n.label}
                </FooterLink>
              ))}
              <FooterLink href="/insights">Insights</FooterLink>
              <FooterLink href="/locations">Locations</FooterLink>
            </FooterCol>
            <FooterCol title="Solutions">
              {solutions.map((s) => (
                <FooterLink key={s.slug} href={`/solutions/${s.slug}`}>
                  {s.title}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Industries">
              {industries.slice(0, 6).map((i) => (
                <FooterLink key={i.slug} href={`/industries#${i.slug}`}>
                  {i.name}
                </FooterLink>
              ))}
              <FooterLink href="/industries">All industries →</FooterLink>
            </FooterCol>
            <FooterCol title="Contact">
              {email && <FooterLink href={`mailto:${email}`}>{email}</FooterLink>}
              {phone && <FooterLink href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</FooterLink>}
              {address && <li className="text-sm leading-relaxed text-grey">{address}</li>}
              <FooterLink href="/contact">Project enquiry form</FooterLink>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-grey transition-colors hover:text-white"
                  >
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </FooterCol>
          </div>
        </div>

        {/* Regions served — clean internal link architecture for regional discovery */}
        <div className="mt-16 border-t border-white/[0.07] pt-8">
          <p className="label-k mb-4 text-white/60">Regions we serve</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
            {locations.map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="text-xs text-grey transition-colors duration-300 hover:text-white"
                >
                  {loc.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-white/[0.07] pt-8 text-xs text-grey md:flex-row md:items-center md:justify-between">
          <p>© {year} Kaltrid Technologies. All rights reserved.</p>
          <p className="label-k order-first md:order-none">Calibrated Flow.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="label-k mb-5 text-white/85">{title}</h3>
      <ul className="space-y-3.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const isExt = href.startsWith("mailto:") || href.startsWith("tel:");
  const cls = "text-sm text-grey transition-colors duration-300 hover:text-white break-words";
  return <li>{isExt ? <a href={href} className={cls}>{children}</a> : <Link href={href} className={cls}>{children}</Link>}</li>;
}
