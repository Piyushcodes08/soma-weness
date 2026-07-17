import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { products } from "../data/mockData";

const concerns = [
  {
    id: "pain-stiffness",
    name: "Pain & stiffness",
    description: "Everyday muscle tension, back discomfort and joint stiffness.",
    recommendedProductId: "mag-pain-spray",
  },
  {
    id: "better-sleep",
    name: "Better sleep",
    description: "A calming wind-down routine before rest.",
    recommendedProductId: "mag-sleep-lotion",
  },
  {
    id: "muscle-fatigue",
    name: "Muscle recovery",
    description: "Post-workout soreness and tired muscles.",
    recommendedProductId: "epsom-muscle-soak",
  },
  {
    id: "nasal-head",
    name: "Nasal comfort",
    description: "A refreshing routine for seasonal stuffiness.",
    recommendedProductId: "nasal-relief-inhaler",
  },
  {
    id: "dry-sensitive-skin",
    name: "Dry skin relief",
    description: "Dryness, itchiness and a compromised moisture barrier.",
    recommendedProductId: "calm-oat-wash",
  },
  {
    id: "everyday-wellness",
    name: "Everyday wellness",
    description: "Simple daily support for an active routine.",
    recommendedProductId: "joint-rollon",
  },
] as const;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const SolutionFinderSection: React.FC = () => {
  const { addToCart, setQuickViewProduct, showToast } = useApp();
  const shouldReduceMotion = useReducedMotion();
  const [selectedConcernIndex, setSelectedConcernIndex] = React.useState(0);

  const activeConcern = concerns[selectedConcernIndex];
  const recommendedProduct =
    products.find(
      (product) => product.id === activeConcern.recommendedProductId,
    ) ?? products[0];

  const handleAddToCart = () => {
    if (!recommendedProduct) return;

    if (recommendedProduct.isSoldOut) {
      showToast(`${recommendedProduct.name} is currently sold out.`, "error");
      return;
    }

    addToCart(
      recommendedProduct,
      recommendedProduct.sizes?.[0] || "Standard",
      1,
    );
    showToast(`${recommendedProduct.name} added to your shopping bag.`, "success");
  };

  if (!recommendedProduct) return null;

  const savings = Math.max(
    recommendedProduct.mrp - recommendedProduct.sellingPrice,
    0,
  );

  return (
    <section
      id="solution-finder"
      aria-labelledby="solution-finder-heading"
      className="relative isolate overflow-hidden bg-[#071b18] py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-48 h-[520px] w-[520px] rounded-full bg-[#2f8069]/25 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 -left-40 h-[440px] w-[440px] rounded-full bg-[#d8f36a]/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.7)_1px,transparent_1px)] [background-size:72px_72px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 grid gap-7 border-b border-white/10 pb-9 lg:grid-cols-[1fr_420px] lg:items-end">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8fd4bd]">
              <span className="h-px w-8 bg-[#8fd4bd]" />
              <Sparkles size={15} aria-hidden="true" />
              Guided product finder
            </div>
            <h2
              id="solution-finder-heading"
              className="font-[Manrope] text-4xl font-bold leading-[1.04] tracking-[-0.05em] sm:text-5xl lg:text-6xl"
            >
              Find a routine that fits
              <span className="block text-[#8fd4bd]">what you need today.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/60 lg:text-right">
            Choose your primary concern to explore a relevant product from our
            collection. This guide is informational and does not replace
            professional medical advice.
          </p>
        </div>

        <div className="grid overflow-hidden border border-white/15 bg-white/[0.035] shadow-[0_34px_100px_rgba(0,0,0,0.28)] backdrop-blur-sm lg:grid-cols-[0.78fr_1.22fr]">
          <div className="border-b border-white/10 p-5 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8fd4bd]">
                  Step 01
                </p>
                <h3 className="mt-2 font-[Manrope] text-xl font-bold">
                  Select your concern
                </h3>
              </div>
              <span className="grid h-10 w-10 place-items-center border border-white/15 text-white/55">
                <Search size={17} aria-hidden="true" />
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Wellness concerns"
              className="grid gap-2"
            >
              {concerns.map((concern, index) => {
                const isActive = selectedConcernIndex === index;

                return (
                  <button
                    key={concern.id}
                    id={`concern-tab-${concern.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="solution-result"
                    onClick={() => setSelectedConcernIndex(index)}
                    className={`group flex min-h-[68px] w-full items-center gap-4 border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8fd4bd]/20 ${
                      isActive
                        ? "border-white bg-white text-[#10201b]"
                        : "border-white/10 bg-white/[0.025] text-white hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center border text-[10px] font-bold ${
                        isActive
                          ? "border-[#bcd5cc] bg-[#edf6f2] text-[#23745f]"
                          : "border-white/15 text-white/45"
                      }`}
                    >
                      {isActive ? <Check size={14} /> : `0${index + 1}`}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold">
                        {concern.name}
                      </span>
                      <span
                        className={`mt-1 block text-xs leading-5 ${
                          isActive ? "text-[#687872]" : "text-white/45"
                        }`}
                      >
                        {concern.description}
                      </span>
                    </span>
                    <ChevronRight
                      size={17}
                      className={isActive ? "text-[#23745f]" : "text-white/30"}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#f3f7f5] p-5 text-[#10201b] sm:p-8 lg:p-10 xl:p-12">
            <div className="mb-6 flex items-center justify-between border-b border-[#d7e2de] pb-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#23745f]">
                  Step 02
                </p>
                <h3 className="mt-2 font-[Manrope] text-xl font-bold">
                  Your suggested match
                </h3>
              </div>
              <span className="hidden text-xs font-semibold text-[#71817c] sm:block">
                Based on your selection
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                id="solution-result"
                role="tabpanel"
                aria-labelledby={`concern-tab-${activeConcern.id}`}
                key={recommendedProduct.id}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 14 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.38,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid gap-7 md:grid-cols-[minmax(220px,0.82fr)_1.18fr] md:items-center"
              >
                <div className="relative aspect-square overflow-hidden border border-[#d3dfda] bg-white">
                  <img
                    src={recommendedProduct.primaryImage}
                    alt={recommendedProduct.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 border border-white/25 bg-[#071b18]/85 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-md">
                    Suggested match
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#23745f]">
                    For {activeConcern.name}
                  </p>
                  <h4 className="mt-3 font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">
                    {recommendedProduct.name}
                  </h4>
                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-[#63736d]">
                    {recommendedProduct.benefitStatement ||
                      recommendedProduct.description}
                  </p>

                  {recommendedProduct.whySuitable && (
                    <div className="mt-5 border-l-2 border-[#23745f] bg-white px-4 py-3">
                      <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#23745f]">
                        <ShieldCheck size={14} aria-hidden="true" />
                        Why it may fit
                      </p>
                      <p className="mt-2 text-xs leading-5 text-[#63736d]">
                        {recommendedProduct.whySuitable}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-end gap-3 border-y border-[#d7e2de] py-5">
                    <span className="font-[Manrope] text-3xl font-bold tracking-[-0.04em]">
                      {formatCurrency(recommendedProduct.sellingPrice)}
                    </span>
                    {recommendedProduct.mrp >
                      recommendedProduct.sellingPrice && (
                      <span className="mb-1 text-sm text-[#8a9893] line-through">
                        {formatCurrency(recommendedProduct.mrp)}
                      </span>
                    )}
                    {savings > 0 && (
                      <span className="mb-1 text-xs font-bold text-[#23745f]">
                        Save {formatCurrency(savings)}
                      </span>
                    )}
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(recommendedProduct)}
                      className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#23745f] bg-transparent px-5 text-xs font-bold text-[#23745f] transition hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/15"
                    >
                      Review details
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={recommendedProduct.isSoldOut}
                      className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#23745f] px-5 text-xs font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:bg-[#9aaba5]"
                    >
                      <ShoppingBag size={16} aria-hidden="true" />
                      {recommendedProduct.isSoldOut
                        ? "Currently sold out"
                        : "Add to cart"}
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-6 max-w-4xl text-xs leading-5 text-white/45">
          Recommendations are based only on the concern selected above and
          general product information. Always review ingredients, directions
          and warnings; consult a qualified professional for persistent or
          severe symptoms.
        </p>
      </div>
    </section>
  );
};