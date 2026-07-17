import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Heart,
  PackageSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { products } from "../data/mockData";
import { ProductCard } from "../components/product/ProductCard";

export const WishlistSection: React.FC = () => {
  const {
    wishlist,
    setSelectedCategory,
    setSelectedConcern,
  } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const favoritedProducts = React.useMemo(
    () => products.filter((product) => wishlist.includes(product.id)),
    [wishlist],
  );

  const handleBrowseAll = () => {
    setSelectedCategory(null);
    setSelectedConcern(null);
    document
      .getElementById("shop-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="wishlist-section"
      aria-labelledby="wishlist-heading"
      className="relative isolate scroll-mt-24 overflow-hidden border-t border-[#dce6e2] bg-[#f6f8f7] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-52 h-[480px] w-[480px] rounded-full bg-[#23745f]/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.header
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 grid gap-6 border-b border-[#d7e2de] pb-8 md:grid-cols-[1fr_auto] md:items-end lg:mb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />
              <Sparkles size={15} aria-hidden="true" />
              Your saved collection
            </div>
            <h2
              id="wishlist-heading"
              className="font-[Manrope] text-4xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-5xl lg:text-6xl"
            >
              Favourites worth
              <span className="block text-[#23745f]">returning to.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base">
              Keep products you are considering together, compare their
              details and add them to your routine whenever you are ready.
            </p>
          </div>

          <div className="flex items-center gap-3 md:pb-1">
            <span className="grid h-12 w-12 place-items-center border border-[#cbd9d4] bg-white text-[#23745f]">
              <Heart
                size={19}
                fill={favoritedProducts.length ? "currentColor" : "none"}
                aria-hidden="true"
              />
            </span>
            <div>
              <p className="font-[Manrope] text-2xl font-bold leading-none text-[#10201b]">
                {favoritedProducts.length}
              </p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#71817c]">
                {favoritedProducts.length === 1 ? "Saved item" : "Saved items"}
              </p>
            </div>
          </div>
        </motion.header>

        {favoritedProducts.length === 0 ? (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            role="status"
            className="relative overflow-hidden border border-[#d4dfdb] bg-white px-6 py-16 text-center shadow-[0_24px_70px_rgba(16,32,27,0.07)] sm:px-10 sm:py-20"
          >
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-44 w-44 -translate-x-1/2 -translate-y-2/3 rounded-full bg-[#23745f]/10 blur-3xl"
            />
            <div className="relative mx-auto grid h-16 w-16 place-items-center border border-[#cfe0da] bg-[#eff7f4] text-[#23745f]">
              <Heart size={27} aria-hidden="true" />
              <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-[#10201b] text-white">
                <PackageSearch size={12} aria-hidden="true" />
              </span>
            </div>

            <h3 className="mt-7 font-[Manrope] text-2xl font-bold tracking-[-0.035em] text-[#10201b] sm:text-3xl">
              Your collection is ready to begin
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#63736d]">
              Tap the heart on any product to save it here for easy comparison
              and future consideration.
            </p>

            <button
              type="button"
              onClick={handleBrowseAll}
              className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2 bg-[#23745f] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
            >
              Browse all products
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <div className="mx-auto mt-8 flex max-w-md items-start justify-center gap-2 border-t border-[#e0e8e5] pt-5 text-left text-xs leading-5 text-[#788781]">
              <ShieldCheck
                size={15}
                className="mt-0.5 shrink-0 text-[#23745f]"
                aria-hidden="true"
              />
              Saved products are for convenience. Review current ingredients,
              pricing and availability before purchasing.
            </div>
          </motion.div>
        ) : (
          <>
            <div
              role="status"
              aria-live="polite"
              className="sr-only"
            >
              {favoritedProducts.length} saved products displayed.
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
              className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {favoritedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min(index * 0.06, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#d7e2de] pt-7 sm:flex-row">
              <p className="text-xs leading-5 text-[#71817c]">
                Looking for something different? Explore the complete product
                collection.
              </p>
              <button
                type="button"
                onClick={handleBrowseAll}
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#23745f] transition hover:text-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/15"
              >
                Continue browsing
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};