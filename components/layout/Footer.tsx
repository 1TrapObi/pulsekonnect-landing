import Link from "next/link";
import { Container } from "@/components/shared/Container";

const footerLinks = {
  Product: [
    { href: "/features", label: "Features" },
    { href: "/pricing", label: "Pricing" },
  ],
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ],
  Resources: [
    { href: "/resources", label: "Blog" },
    { href: "/resources", label: "Case Studies" },
    { href: "/pricing", label: "FAQ" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <Container>
        <div className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold">
              <div className="h-8 w-8 rounded bg-primary" aria-hidden="true" />
              <span>PulseKonnect AI</span>
            </Link>
            <p className="mt-4 text-sm text-white/70">
              Business automation for homecare agencies and behavioral health providers.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold">{title}</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 py-8 text-sm text-white/70">
          © 2025 PulseKonnect AI. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
