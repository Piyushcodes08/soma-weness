import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  PackageSearch,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { products } from "../data/mockData";
import { ProductCard } from "../components/product/ProductCard";
import { useApp } from "../context/AppContext";

type ProductTab =
  | "Best Sellers"
  | "New Launches"
  | "Trending"
  | "All";

const tabs: ProductTab[] = [
  "Best Sellers",
  "New Launches",
  "Trending",
  "All",
];

const normalizeText = (value?: string | null) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ");

const formatFilterLabel = (value: string) =>
  value
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());

const productMatchesTab = (
  badge: string | null | undefined,
  tab: ProductTab,
) => {
  if (tab === "All") return true;

  const normalizedBadge = normalizeText(badge);

  if (tab === "Best Sellers") {
    return (
      normalizedBadge.includes("best seller") ||
      normalizedBadge.includes("bestseller")
    );
  }

  if (tab === "New Launches") {
    return (
      normalizedBadge === "new" ||
      normalizedBadge.includes("new launch") ||
      normalizedBadge.includes("new arrival")
    );
  }

  if (tab === "Trending") {
    return normalizedBadge.includes("trending");
  }

  return true;
};

export const FeaturedProductsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const {
    selectedCategory,
    setSelectedCategory,
    selectedConcern,
    setSelectedConcern,
  } = useApp();

  const [activeTab, setActiveTab] =
    React.useState<ProductTab>("Best Sellers");

  const filteredProducts = React.useMemo(() => {
    return products.filter((product) => {
      const categoryMatches = selectedCategory
        ? normalizeText(product.category) ===
          normalizeText(selectedCategory)
        : true;

      const concernMatches = selectedConcern
        ? normalizeText(product.concernId) ===
          normalizeText(selectedConcern)
        : true;

      const tabMatches = productMatchesTab(
        product.badge,
        activeTab,
      );

      return categoryMatches && concernMatches && tabMatches;
    });
  }, [selectedCategory, selectedConcern, activeTab]);

  const hasExternalFilters = Boolean(
    selectedCategory || selectedConcern,
  );

  const hasAnyFilters =
    hasExternalFilters || activeTab !== "All";

  const resetAllFilters = () => {
    setSelectedCategory(null);
    setSelectedConcern(null);
    setActiveTab("All");
  };

  const scrollToBundles = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    const target = document.getElementById("bundles-section");

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="shop-section"
      aria-labelledby="featured-products-heading"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute -right-48 top-0 h-[440px] w-[440px] rounded-full bg-[#23745f]/[0.08] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Section heading */}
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
          className="mb-8 flex flex-col justify-between gap-8 border-b border-[#d9e4df] pb-8 lg:flex-row lg:items-end lg:gap-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />

              <ShoppingBag size={15} aria-hidden="true" />

              Soma collection
            </div>

            <h2
              id="featured-products-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Find your everyday
              <span className="block text-[#23745f]">
                wellness essential.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Explore personal-care and wellness products organized by
              popularity, launch status, category and everyday concern.
            </p>
          </div>

          {/* Tabs */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#71817c]">
              <SlidersHorizontal
                size={14}
                className="text-[#23745f]"
                aria-hidden="true"
              />

              Browse collection
            </div>

            <div
              role="tablist"
              aria-label="Filter products by collection"
              className="flex max-w-full gap-1 overflow-x-auto border border-[#d5e1dc] bg-[#f5f8f7] p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab;

                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`min-h-10 shrink-0 px-4 py-2 text-xs font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#23745f] ${
                      isActive
                        ? "bg-[#23745f] text-white shadow-sm"
                        : "text-[#63736d] hover:bg-white hover:text-[#10201b]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Results and filter summary */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p
              className="text-sm font-semibold text-[#10201b]"
              aria-live="polite"
            >
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? "product"
                : "products"}{" "}
              found
            </p>

            <p className="mt-1 text-xs text-[#71817c]">
              Showing: {activeTab}
            </p>
          </div>

          {hasAnyFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex min-h-10 w-fit items-center gap-2 border border-[#c9d7d2] px-4 py-2 text-xs font-bold text-[#52615c] transition hover:border-[#23745f] hover:text-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset all filters
            </button>
          )}
        </div>

        {/* Active external filters */}
        <AnimatePresence>
          {hasExternalFilters && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-2 border border-[#d3e1db] bg-[#f3f8f5] p-3">
                <span className="mr-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#71817c]">
                  Active filters
                </span>

                {selectedCategory && (
                  <span className="inline-flex min-h-9 items-center gap-2 border border-[#c4d8cf] bg-white pl-3 text-xs font-semibold text-[#23745f]">
                    Category:
                    <strong>
                      {formatFilterLabel(selectedCategory)}
                    </strong>

                    <button
                      type="button"
                      onClick={() => setSelectedCategory(null)}
                      aria-label={`Remove ${formatFilterLabel(
                        selectedCategory,
                      )} category filter`}
                      className="grid h-9 w-9 place-items-center border-l border-[#d5e1dc] text-[#71817c] transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#23745f]"
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  </span>
                )}

                {selectedConcern && (
                  <span className="inline-flex min-h-9 items-center gap-2 border border-[#c4d8cf] bg-white pl-3 text-xs font-semibold text-[#23745f]">
                    Concern:
                    <strong>
                      {formatFilterLabel(selectedConcern)}
                    </strong>

                    <button
                      type="button"
                      onClick={() => setSelectedConcern(null)}
                      aria-label={`Remove ${formatFilterLabel(
                        selectedConcern,
                      )} concern filter`}
                      className="grid h-9 w-9 place-items-center border-l border-[#d5e1dc] text-[#71817c] transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#23745f]"
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products */}
        <AnimatePresence mode="wait">
          {filteredProducts.length === 0 ? (
            <motion.div
              key="empty-products"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 16 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="border border-[#d7e2de] bg-[#f5f8f7] px-6 py-16 text-center"
            >
              <div className="mx-auto grid h-16 w-16 place-items-center border border-[#cbdad4] bg-white text-[#23745f]">
                <PackageSearch size={29} aria-hidden="true" />
              </div>

              <h3 className="mt-6 font-[Manrope] text-2xl font-bold tracking-[-0.03em] text-[#10201b]">
                No matching products found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#71817c]">
                No products currently match this combination of collection,
                category and concern filters.
              </p>

              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-[#23745f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
              >
                <RotateCcw size={15} aria-hidden="true" />
                Show all products
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${activeTab}-${selectedCategory}-${selectedConcern}`}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 14 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
              }}
              className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-6"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.4,
                    delay: shouldReduceMotion
                      ? 0
                      : (index % 4) * 0.05,
                  }}
                  className="h-full min-w-0"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bundle CTA */}
        <div className="mt-14 grid overflow-hidden border border-[#d6e2dd] bg-[#f3f7f5] sm:grid-cols-[1fr_auto]">
          <div className="flex items-start gap-4 p-6 sm:items-center sm:p-8">
            <span className="grid h-11 w-11 shrink-0 place-items-center bg-[#e7f2ed] text-[#23745f]">
              <Sparkles size={20} aria-hidden="true" />
            </span>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
                Build a complete routine
              </p>

              <p className="mt-2 text-sm leading-6 text-[#63736d]">
                Explore curated product combinations and clearly displayed
                bundle savings.
              </p>
            </div>
          </div>

          <a
            href="#bundles-section"
            onClick={scrollToBundles}
            className="group inline-flex min-h-14 items-center justify-center gap-2 border-t border-[#d6e2dd] bg-[#23745f] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#a9e8d0] sm:min-w-[240px] sm:border-l sm:border-t-0"
          >
            Explore bundles

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Product information note */}
        <div className="mt-8 border-t border-[#d9e4df] pt-7">
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Product categories, badges and concern filters are provided for
            general discovery. Review each product’s ingredients,
            directions, warnings and suitability information before use.
          </p>
        </div>
      </div>
    </section>
  );
};