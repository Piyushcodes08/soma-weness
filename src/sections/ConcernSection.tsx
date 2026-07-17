import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  Check,
  CircleDot,
  Search,
  Sparkles,
} from "lucide-react";
import { concerns } from "../data/mockData";
import { useApp } from "../context/AppContext";

export const ConcernSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const {
    selectedConcern,
    setSelectedConcern,
    setSelectedCategory,
  } = useApp();

  const handleConcernClick = (concernId: string) => {
    const nextConcernId =
      selectedConcern === concernId ? null : concernId;

    setSelectedConcern(nextConcernId);
    setSelectedCategory(null);

    window.requestAnimationFrame(() => {
      document.getElementById("shop-section")?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <section
      id="shop-by-concern"
      aria-labelledby="concerns-heading"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute -right-48 top-0 h-[440px] w-[440px] rounded-full bg-[#23745f]/[0.08] blur-[140px]"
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
          className="mb-10 flex flex-col justify-between gap-7 border-b border-[#d9e4df] pb-8 md:flex-row md:items-end lg:mb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />

              <CircleDot size={15} aria-hidden="true" />

              Shop by concern
            </div>

            <h2
              id="concerns-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Find products for
              <span className="block text-[#23745f]">
                your everyday needs.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Select a concern to narrow the product collection and
              discover options that may complement your personal-care or
              wellness routine.
            </p>
          </div>

          <div className="flex items-start gap-3 border-l border-[#c8d7d1] pl-5">
            <Search
              size={17}
              className="mt-0.5 shrink-0 text-[#23745f]"
              aria-hidden="true"
            />

            <p className="max-w-xs text-xs leading-5 text-[#71817c]">
              Select the active concern again to remove the filter.
            </p>
          </div>
        </motion.div>

        {/* Concern grid */}
        {concerns.length > 0 ? (
          <div
            className="grid grid-cols-1 gap-px overflow-hidden border border-[#d9e4df] bg-[#d9e4df] sm:grid-cols-2 lg:grid-cols-3"
            aria-label="Choose a wellness concern"
          >
            {concerns.map((concern, index) => {
              const isSelected =
                selectedConcern === concern.id;

              return (
                <motion.article
                  key={concern.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 22 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion
                      ? 0
                      : (index % 3) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative min-w-0 bg-white"
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleConcernClick(concern.id)
                    }
                    aria-pressed={isSelected}
                    aria-label={`${
                      isSelected ? "Remove" : "Apply"
                    } ${concern.name} concern filter`}
                    className={`relative flex min-h-[235px] w-full flex-col p-5 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#23745f]/25 sm:p-6 ${
                      isSelected
                        ? "bg-[#edf6f2]"
                        : "bg-white hover:bg-[#f5f8f7]"
                    }`}
                  >
                    {/* Card header */}
                    <div className="flex w-full items-start justify-between gap-5">
                      <div
                        className={`relative h-20 w-20 shrink-0 overflow-hidden border transition duration-300 ${
                          isSelected
                            ? "border-[#23745f]"
                            : "border-[#d7e2de] group-hover:border-[#9eb9ae]"
                        }`}
                      >
                        <img
                          src={concern.image}
                          alt={concern.name}
                          loading={index < 6 ? "eager" : "lazy"}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                        />

                        <div className="absolute inset-0 bg-[#061916]/[0.06]" />

                        {isSelected && (
                          <span className="absolute inset-0 grid place-items-center bg-[#061916]/35 text-white">
                            <Check
                              size={23}
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span className="font-[Manrope] text-[10px] font-bold tracking-[0.15em] text-[#8a9a94]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`border px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] ${
                            isSelected
                              ? "border-[#23745f] bg-[#23745f] text-white"
                              : "border-[#ccdad5] bg-[#f4f8f6] text-[#63736d]"
                          }`}
                        >
                          {concern.productCount}{" "}
                          {concern.productCount === 1
                            ? "product"
                            : "products"}
                        </span>
                      </div>
                    </div>

                    {/* Card content */}
                    <div className="mt-5 flex flex-1 flex-col">
                      <h3
                        className={`font-[Manrope] text-lg font-bold tracking-[-0.025em] transition-colors sm:text-xl ${
                          isSelected
                            ? "text-[#23745f]"
                            : "text-[#10201b] group-hover:text-[#23745f]"
                        }`}
                      >
                        {concern.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#697873] sm:text-sm sm:leading-6">
                        {concern.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#dfe8e4] pt-4">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-[0.13em] ${
                            isSelected
                              ? "text-[#23745f]"
                              : "text-[#71817c]"
                          }`}
                        >
                          {isSelected
                            ? "Active filter"
                            : "Show products"}
                        </span>

                        <span
                          className={`grid h-9 w-9 place-items-center border transition duration-300 ${
                            isSelected
                              ? "border-[#23745f] bg-[#23745f] text-white"
                              : "border-[#c7d7d1] text-[#23745f] group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white"
                          }`}
                        >
                          {isSelected ? (
                            <Check size={15} aria-hidden="true" />
                          ) : (
                            <ArrowRight
                              size={15}
                              className="transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Selected or hover line */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#23745f] transition-transform duration-500 ${
                        isSelected
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="border border-[#d9e4df] bg-[#f5f8f7] px-6 py-14 text-center">
            <Sparkles
              size={32}
              className="mx-auto text-[#8ca198]"
              aria-hidden="true"
            />

            <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#10201b]">
              Concern filters are coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
              Concern-based product discovery has not yet been configured.
            </p>
          </div>
        )}

        {/* Responsible guidance */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#d9e4df] pt-7 sm:flex-row sm:items-start">
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Concern filters are provided for general product discovery and
            are not a diagnosis or personalised medical recommendation.
            Review individual product information and consult a qualified
            healthcare professional when appropriate.
          </p>

          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
            Discover responsibly
          </span>
        </div>
      </div>
    </section>
  );
};