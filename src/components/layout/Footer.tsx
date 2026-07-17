import React from "react";
import {
  ArrowUpRight,
  Clock,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "../../context/AppContext";

const discoverLinks = [
  { label: "Shop by concern", href: "#shop-by-concern" },
  { label: "Shop by routine", href: "#shop-by-routine" },
  { label: "Shop by ingredient", href: "#shop-by-ingredient" },
  { label: "Value bundles", href: "#bundles-section" },
  { label: "Expert journal", href: "#expert-articles" },
];

const companyLinks = [
  { label: "Our story", href: "#about-story" },
  { label: "Press", href: "#press-section" },
  { label: "Contact", href: "mailto:support@somawellness.com" },
  { label: "Partnerships", href: "mailto:partner@somawellness.com" },
  { label: "Careers", href: "mailto:careers@somawellness.com" },
];

const helpLinks = [
  { label: "Track an order", href: "/track-order" },
  { label: "Shipping & delivery", href: "/shipping" },
  { label: "Returns & cancellations", href: "/returns" },
  { label: "Frequently asked questions", href: "/faq" },
  { label: "Product usage guide", href: "#how-to-use" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refunds", href: "/refund-policy" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Product disclaimer", href: "/product-disclaimer" },
];

const shopLinks = [
  { label: "Pain relief", category: "pain-relief" },
  { label: "Sleep routine", category: "sleep-routine" },
  { label: "Muscle care", category: "muscle-care" },
  { label: "Skin health", category: "skin-health" },
  { label: "Shop all products", category: null },
];

const paymentMethods = ["UPI", "Visa", "Mastercard", "Net banking"];

const FooterLink: React.FC<{
  href: string;
  children: React.ReactNode;
}> = ({ href, children }) => (
  <a
    href={href}
    className="group inline-flex items-center gap-1.5 text-sm leading-6 text-white/55 transition hover:text-[#9bd8c3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78c4aa] focus-visible:ring-offset-4 focus-visible:ring-offset-[#071b18]"
  >
    {children}
    {(href.startsWith("mailto:") || href.startsWith("http")) && (
      <ArrowUpRight
        size={12}
        className="opacity-0 transition group-hover:opacity-100"
        aria-hidden="true"
      />
    )}
  </a>
);

export const Footer: React.FC = () => {
  const { setSelectedCategory } = useApp();

  const handleShopClick = (category: string | null) => {
    setSelectedCategory(category);
    document
      .getElementById("shop-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer
      id="site-footer"
      className="relative isolate overflow-hidden border-t border-white/10 bg-[#071b18] text-white"
    >
      <div
        aria-hidden="true"
        className="absolute -left-52 top-0 h-[520px] w-[520px] rounded-full bg-[#23745f]/20 blur-[170px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-64 right-0 h-[540px] w-[540px] rounded-full bg-[#d8f36a]/[0.07] blur-[170px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-10 border-b border-white/10 py-14 md:grid-cols-[1.2fr_0.8fr] md:items-center lg:py-16">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8fd4bd]">
              <span className="h-px w-8 bg-[#8fd4bd]" />
              Considered care for everyday life
            </p>
            <h2 className="font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl">
              Questions about a product
              <span className="block text-[#8fd4bd]">or your order?</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a
              href="mailto:support@somawellness.com"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/20 px-6 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8fd4bd]/20"
            >
              <Mail size={17} aria-hidden="true" />
              Email support
            </a>
            <a
              href="tel:+919876543210"
              className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#2a7a64] px-6 text-sm font-bold text-white transition hover:bg-[#348c74] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8fd4bd]/20"
            >
              <Phone size={17} aria-hidden="true" />
              Call our team
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.45fr_2.55fr] lg:gap-16">
          <div>
            <a
              href="/"
              aria-label="Soma Wellness home"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8fd4bd]"
            >
              <span className="grid h-11 w-11 place-items-center border border-[#70b9a1]/40 bg-[#1b5f50] text-[#b8ead9]">
                <Leaf size={21} aria-hidden="true" />
              </span>
              <span className="font-[Manrope] text-xl font-bold tracking-[-0.035em]">
                Soma <span className="font-medium text-[#8fd4bd]">Wellness</span>
              </span>
            </a>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/55">
              Thoughtfully developed personal-care and wellness products made
              to fit naturally into active, everyday routines.
            </p>

            <address className="mt-7 space-y-3 text-sm not-italic text-white/55">
              <a
                href="mailto:support@somawellness.com"
                className="flex w-fit items-center gap-3 transition hover:text-[#9bd8c3]"
              >
                <Mail size={16} className="text-[#78c4aa]" aria-hidden="true" />
                support@somawellness.com
              </a>
              <a
                href="tel:+919876543210"
                className="flex w-fit items-center gap-3 transition hover:text-[#9bd8c3]"
              >
                <Phone size={16} className="text-[#78c4aa]" aria-hidden="true" />
                +91 98765 43210
              </a>
              <p className="flex items-center gap-3">
                <Clock size={16} className="text-[#78c4aa]" aria-hidden="true" />
                Monday–Saturday, 9:00–18:00 IST
              </p>
              <p className="flex items-center gap-3">
                <MapPin size={16} className="text-[#78c4aa]" aria-hidden="true" />
                India
              </p>
            </address>

            <a
              href="https://instagram.com/somawellness"
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex h-11 items-center gap-2 border border-white/15 px-4 text-xs font-bold text-white/70 transition hover:border-[#78c4aa] hover:text-[#9bd8c3] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8fd4bd]/20"
            >
              <Instagram size={16} aria-hidden="true" />
              @SomaWellness
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4"
          >
            <div>
              <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.19em] text-[#8fd4bd]">
                Shop
              </h3>
              <ul className="space-y-2.5">
                {shopLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => handleShopClick(link.category)}
                      className="text-left text-sm leading-6 text-white/55 transition hover:text-[#9bd8c3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78c4aa]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.19em] text-[#8fd4bd]">
                Discover
              </h3>
              <ul className="space-y-2.5">
                {discoverLinks.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.19em] text-[#8fd4bd]">
                Company
              </h3>
              <ul className="space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-[10px] font-bold uppercase tracking-[0.19em] text-[#8fd4bd]">
                Help
              </h3>
              <ul className="space-y-2.5">
                {helpLinks.map((link) => (
                  <li key={link.label}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="grid gap-6 border-y border-white/10 py-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={18}
              className="mt-0.5 shrink-0 text-[#78c4aa]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-white/75">
                Secure payment processing
              </p>
              <p className="mt-1 text-xs leading-5 text-white/40">
                Available payment methods are confirmed during checkout.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Accepted payment methods">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="border border-white/10 bg-white/[0.035] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white/55"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 py-7 text-xs text-white/40 lg:flex-row lg:items-center">
          <p>
            © {new Date().getFullYear()} Soma Wellness Private Limited. All
            rights reserved.
          </p>
          <nav aria-label="Legal navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition hover:text-white/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78c4aa]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="border-t border-white/[0.07] py-6 text-[11px] leading-5 text-white/30">
          Product information is provided for general guidance and is not a
          substitute for professional medical advice. Review ingredients,
          directions and warnings before use. Individual experiences may vary.
        </p>
      </div>
    </footer>
  );
};