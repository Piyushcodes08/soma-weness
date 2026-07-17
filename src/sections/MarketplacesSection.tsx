import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { useApp } from "../context/AppContext";

type MarketplaceName =
  | "Amazon"
  | "Nykaa"
  | "Flipkart"
  | "Tata 1mg";

type MarketplaceLinks = Partial<
  Record<MarketplaceName, string>
>;

type MarketplacesSectionProps = {
  marketplaceLinks?: MarketplaceLinks;
};

type Marketplace = {
  name: MarketplaceName;
  label: string;
  shortName: string;
};

const marketplaces: Marketplace[] = [
  {
    name: "Amazon",
    label: "External marketplace",
    shortName: "A",
  },
  {
    name: "Nykaa",
    label: "External marketplace",
    shortName: "N",
  },
  {
    name: "Flipkart",
    label: "External marketplace",
    shortName: "F",
  },
  {
    name: "Tata 1mg",
    label: "External marketplace",
    shortName: "1mg",
  },
];

export const MarketplacesSection: React.FC<
  MarketplacesSectionProps
> = ({ marketplaceLinks = {} }) => {
  const shouldReduceMotion = useReducedMotion();
  const { showToast } = useApp();

  const handlePortalRedirect = (
    marketplace: MarketplaceName,
  ) => {
    const marketplaceUrl = marketplaceLinks[marketplace];

    if (!marketplaceUrl) {
      showToast(
        `${marketplace} storefront link has not been configured yet.`,
        "info",
      );
      return;
    }

    const marketplaceWindow = window.open(
      marketplaceUrl,
      "_blank",
      "noopener,noreferrer",
    );

    if (!marketplaceWindow) {
      showToast(
        "Your browser blocked the new tab. Please allow pop-ups and try again.",
        "error",
      );
    }
  };

  return (
    <section
      id="marketplaces-section"
      aria-labelledby="marketplaces-heading"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -right-48 top-0 h-[420px] w-[420px] rounded-full bg-[#23745f]/[0.08] blur-[135px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 flex flex-col justify-between gap-7 border-b border-[#d9e4df] pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />

              <ShoppingBag size={15} aria-hidden="true" />

              Marketplace access
            </div>

            <h2
              id="marketplaces-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl"
            >
              Shop through your
              <span className="block text-[#23745f]">
                preferred storefront.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base">
              Access configured Soma Wellness storefronts across selected
              external marketplaces.
            </p>
          </div>

          <div className="flex items-start gap-3 border-l border-[#c8d7d1] pl-5">
            <ShieldCheck
              size={18}
              className="mt-0.5 shrink-0 text-[#23745f]"
              aria-hidden="true"
            />

            <p className="max-w-xs text-xs leading-5 text-[#71817c]">
              Confirm the seller, product details and marketplace URL
              before completing an external purchase.
            </p>
          </div>
        </motion.div>

        {/* Marketplace panel */}
        <div className="grid overflow-hidden border border-[#d7e2de] bg-[#d7e2de] sm:grid-cols-2 lg:grid-cols-4">
          {marketplaces.map((marketplace, index) => {
            const isConfigured = Boolean(
              marketplaceLinks[marketplace.name],
            );

            return (
              <motion.article
                key={marketplace.name}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    handlePortalRedirect(marketplace.name)
                  }
                  aria-label={
                    isConfigured
                      ? `Open Soma Wellness storefront on ${marketplace.name}`
                      : `${marketplace.name} storefront is not configured`
                  }
                  className="relative flex min-h-[230px] w-full flex-col p-6 text-left transition duration-300 hover:bg-[#f5f8f7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#23745f]/25 sm:p-7"
                >
                  {/* Number and external indicator */}
                  <div className="flex items-center justify-between">
                    <span className="font-[Manrope] text-[10px] font-bold tracking-[0.15em] text-[#98a7a2]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <ArrowUpRight
                      size={17}
                      className="text-[#8b9b95] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#23745f]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Marketplace mark */}
                  <div className="mt-7 grid h-14 w-14 place-items-center border border-[#c8dad3] bg-[#eff7f4] font-[Manrope] text-lg font-bold text-[#23745f] transition duration-300 group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white">
                    {marketplace.shortName}
                  </div>

                  <h3 className="mt-5 font-[Manrope] text-xl font-bold tracking-[-0.03em] text-[#10201b]">
                    {marketplace.name}
                  </h3>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e0e8e5] pt-4">
                    <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#71817c]">
                      {marketplace.label}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.1em] ${
                        isConfigured
                          ? "text-[#23745f]"
                          : "text-[#9a6713]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 ${
                          isConfigured
                            ? "bg-[#23745f]"
                            : "bg-[#c28a25]"
                        }`}
                      />

                      {isConfigured ? "Available" : "Coming soon"}
                    </span>
                  </div>

                  {/* Hover accent */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#23745f] transition-transform duration-500 group-hover:scale-x-100"
                  />
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Authenticity guidance */}
        <div className="mt-6 grid overflow-hidden border border-[#cfe0d9] bg-[#f1f7f4] lg:grid-cols-[auto_1fr]">
          <div className="flex items-center justify-center border-b border-[#cfe0d9] bg-[#e6f1ec] p-5 text-[#23745f] lg:border-b-0 lg:border-r lg:px-7">
            <ShieldCheck size={24} aria-hidden="true" />
          </div>

          <div className="p-5 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#23745f]">
              Marketplace purchase guidance
            </p>

            <div className="mt-3 grid gap-2 text-xs leading-5 text-[#63736d] md:grid-cols-3">
              <span className="flex items-start gap-2">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-[#23745f]"
                  aria-hidden="true"
                />
                Use only links published through official brand channels.
              </span>

              <span className="flex items-start gap-2">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-[#23745f]"
                  aria-hidden="true"
                />
                Confirm the listed seller before placing the order.
              </span>

              <span className="flex items-start gap-2">
                <CheckCircle2
                  size={14}
                  className="mt-0.5 shrink-0 text-[#23745f]"
                  aria-hidden="true"
                />
                Review marketplace-specific pricing, delivery and returns.
              </span>
            </div>
          </div>
        </div>

        {/* External marketplace notice */}
        <div className="mt-7 flex items-start gap-3 border-t border-[#d9e4df] pt-6">
          <Building2
            size={17}
            className="mt-0.5 shrink-0 text-[#23745f]"
            aria-hidden="true"
          />

          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            External marketplaces operate under their own pricing,
            inventory, shipping, payment and return policies. Storefront
            status and seller information should be verified regularly.
          </p>
        </div>
      </div>
    </section>
  );
};