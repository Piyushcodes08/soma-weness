import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { bundles, products } from "../data/mockData";
import { useApp } from "../context/AppContext";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const BundlesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { addToCart, showToast } = useApp();

  const handleAddBundle = (
    bundleName: string,
    productIds: string[],
  ) => {
    const bundleProducts = productIds
      .map((productId) =>
        products.find((product) => product.id === productId),
      )
      .filter(
        (
          product,
        ): product is (typeof products)[number] =>
          Boolean(product),
      );

    const missingProductCount =
      productIds.length - bundleProducts.length;

    const unavailableProducts = bundleProducts.filter(
      (product) => product.isSoldOut,
    );

    /*
     * Prevent incomplete bundles from being added while the UI still
     * describes them as a complete routine.
     */
    if (
      missingProductCount > 0 ||
      unavailableProducts.length > 0
    ) {
      showToast(
        `The complete "${bundleName}" bundle is currently unavailable. No items were added.`,
        "error",
      );
      return;
    }

    bundleProducts.forEach((product) => {
      addToCart(
        product,
        product.sizes?.[0] || "Standard",
        1,
      );
    });

    showToast(
      `Complete "${bundleName}" bundle added to your shopping bag.`,
      "success",
    );
  };

  const scrollToShop = () => {
    document.getElementById("shop-section")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="bundles-section"
      aria-labelledby="bundles-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[460px] w-[460px] rounded-full bg-[#23745f]/10 blur-[145px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-48 right-0 h-[480px] w-[480px] rounded-full bg-[#e8ff70]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 flex flex-col justify-between gap-7 border-b border-[#d6e2dd] pb-8 md:flex-row md:items-end lg:mb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />

              <Sparkles size={15} aria-hidden="true" />

              Curated bundles
            </div>

            <h2
              id="bundles-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Better together.
              <span className="block text-[#23745f]">
                Simpler as a routine.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Explore thoughtfully grouped products designed to simplify
              everyday personal-care and wellness routines while offering
              clear bundle savings.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToShop}
            className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 border border-[#b9ccc5] bg-white px-6 py-3 text-sm font-bold text-[#10201b] transition duration-300 hover:border-[#23745f] hover:bg-[#23745f] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
          >
            Browse individual products

            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </motion.div>

        {/* Bundles */}
        {bundles.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
            {bundles.map((bundle, index) => {
              const matchedProducts = bundle.productIds
                .map((productId) =>
                  products.find(
                    (product) => product.id === productId,
                  ),
                )
                .filter(Boolean);

              const completeBundleAvailable =
                matchedProducts.length ===
                  bundle.productIds.length &&
                matchedProducts.every(
                  (product) => !product?.isSoldOut,
                );

              const calculatedSavings = Math.max(
                bundle.individualTotal - bundle.bundlePrice,
                0,
              );

              const savings =
                bundle.savings ?? calculatedSavings;

              const discountPercentage =
                bundle.individualTotal > 0
                  ? Math.round(
                      (savings / bundle.individualTotal) * 100,
                    )
                  : 0;

              return (
                <motion.article
                  key={bundle.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 26 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion
                      ? 0
                      : (index % 2) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex h-full flex-col overflow-hidden border border-[#d7e2de] bg-white shadow-[0_20px_55px_rgba(7,27,24,0.07)] transition-shadow duration-500 hover:shadow-[0_26px_70px_rgba(7,27,24,0.12)] sm:grid sm:grid-cols-[0.9fr_1.1fr]"
                >
                  {/* Bundle image */}
                  <div className="relative min-h-[300px] overflow-hidden bg-[#dfe8e4] sm:min-h-full">
                    <img
                      src={bundle.image}
                      alt={`${bundle.name} product bundle`}
                      referrerPolicy="no-referrer"
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.055]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/75 via-transparent to-black/5" />

                    {/* Product count */}
                    <span className="absolute left-5 top-5 inline-flex items-center gap-2 border border-white/25 bg-[#061916]/70 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      <PackageCheck
                        size={14}
                        className="text-[#dfffa0]"
                        aria-hidden="true"
                      />

                      {bundle.productIds.length}{" "}
                      {bundle.productIds.length === 1
                        ? "product"
                        : "products"}
                    </span>

                    {/* Number */}
                    <span className="absolute right-5 top-5 font-[Manrope] text-xs font-bold tracking-[0.14em] text-white/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#dfffa0]">
                        Routine collection
                      </p>

                      <p className="mt-2 text-xs text-white/70">
                        Complete product set
                      </p>
                    </div>
                  </div>

                  {/* Bundle details */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div>
                      <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
                        <CheckCircle2 size={14} aria-hidden="true" />

                        Curated combination
                      </div>

                      <h3 className="font-[Manrope] text-2xl font-bold leading-tight tracking-[-0.035em] text-[#10201b]">
                        {bundle.name}
                      </h3>

                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#697873]">
                        {bundle.benefit}
                      </p>
                    </div>

                    {/* Pricing */}
                    <div className="mt-6 border-y border-[#dce6e2] py-5">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#84938e]">
                            Individual total
                          </p>

                          <p className="mt-2 text-sm font-semibold text-[#8b9994] line-through">
                            {formatCurrency(bundle.individualTotal)}
                          </p>
                        </div>

                        <div className="border-l border-[#dce6e2] pl-4">
                          <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#23745f]">
                            Bundle price
                          </p>

                          <p className="mt-1 font-[Manrope] text-xl font-bold text-[#10201b]">
                            {formatCurrency(bundle.bundlePrice)}
                          </p>
                        </div>
                      </div>

                      {savings > 0 && (
                        <div className="mt-4 flex items-center justify-between border border-[#cce0d7] bg-[#eff7f3] px-3 py-2.5">
                          <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#23745f]">
                            Your bundle saving
                          </span>

                          <span className="text-sm font-bold text-[#17634f]">
                            {formatCurrency(savings)}
                            {discountPercentage > 0 &&
                              ` · ${discountPercentage}%`}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Availability */}
                    <div className="mt-5 flex items-center gap-2 text-xs font-semibold">
                      <span
                        className={`h-2 w-2 ${
                          completeBundleAvailable
                            ? "bg-[#2d8b6f]"
                            : "bg-[#b87520]"
                        }`}
                      />

                      <span
                        className={
                          completeBundleAvailable
                            ? "text-[#23745f]"
                            : "text-[#9a6713]"
                        }
                      >
                        {completeBundleAvailable
                          ? "Complete bundle available"
                          : "One or more products unavailable"}
                      </span>
                    </div>

                    {/* Add bundle */}
                    <button
                      type="button"
                      onClick={() =>
                        handleAddBundle(
                          bundle.name,
                          bundle.productIds,
                        )
                      }
                      disabled={!completeBundleAvailable}
                      className="group/button mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 bg-[#23745f] px-5 py-4 text-sm font-bold text-white transition duration-300 hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:bg-[#a8b5b0] disabled:text-white/80"
                    >
                      <ShoppingBag size={18} aria-hidden="true" />

                      {completeBundleAvailable
                        ? "Add complete bundle"
                        : "Bundle unavailable"}

                      {completeBundleAvailable && (
                        <ArrowRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform group-hover/button:translate-x-1"
                        />
                      )}
                    </button>
                  </div>

                  {/* Hover accent */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#23745f] transition-transform duration-500 group-hover:scale-x-100"
                  />
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="border border-[#d7e2de] bg-white px-6 py-14 text-center">
            <PackageCheck
              size={34}
              className="mx-auto text-[#8ca198]"
              aria-hidden="true"
            />

            <h3 className="mt-5 font-[Manrope] text-xl font-bold text-[#10201b]">
              New bundles are coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
              We’re preparing practical product combinations for everyday
              personal-care routines.
            </p>
          </div>
        )}

        {/* Responsible note */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#d6e2dd] pt-7 sm:flex-row sm:items-start">
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Bundle savings are calculated against the listed individual
            product total and may change with product pricing. Bundled
            products are grouped for convenience and do not guarantee a
            particular wellness or medical outcome.
          </p>

          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
            Clear bundle value
          </span>
        </div>
      </div>
    </section>
  );
};