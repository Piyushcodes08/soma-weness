import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  Check,
  Grid3X3,
  Sparkles,
} from "lucide-react";
import { categories } from "../data/mockData";
import { useApp } from "../context/AppContext";

export const CategorySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const {
    selectedCategory,
    setSelectedCategory,
    setSelectedConcern,
  } = useApp();

  const handleCategorySelect = (categoryId: string) => {
    const nextCategoryId =
      selectedCategory === categoryId ? null : categoryId;

    setSelectedCategory(nextCategoryId);
    setSelectedConcern(null);

    window.requestAnimationFrame(() => {
      document.getElementById("shop-section")?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <section
      id="categories-section"
      aria-labelledby="categories-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[440px] w-[440px] rounded-full bg-[#23745f]/10 blur-[140px]"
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

              <Grid3X3 size={15} aria-hidden="true" />

              Product categories
            </div>

            <h2
              id="categories-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Shop by
              <span className="block text-[#23745f]">
                everyday need.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Explore personal-care and wellness products organized into
              clear categories, making it easier to find options for your
              routine.
            </p>
          </div>

          <div className="flex items-center gap-3 border-l border-[#c8d7d1] pl-4">
            <Sparkles
              size={17}
              className="shrink-0 text-[#23745f]"
              aria-hidden="true"
            />

            <p className="max-w-xs text-xs leading-5 text-[#71817c]">
              Select a category to filter the product collection.
            </p>
          </div>
        </motion.div>

        {/* Category cards */}
        {categories.length > 0 ? (
          <div className="relative">
            <div
              className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:gap-5 xl:grid-cols-6"
              aria-label="Choose a product category"
            >
              {categories.map((category, index) => {
                const isSelected =
                  selectedCategory === category.id;

                return (
                  <motion.article
                    key={category.id}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 24 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.55,
                      delay: shouldReduceMotion
                        ? 0
                        : (index % 6) * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group min-w-[250px] snap-start md:min-w-0"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        handleCategorySelect(category.id)
                      }
                      aria-pressed={isSelected}
                      aria-label={`${
                        isSelected ? "Remove" : "Apply"
                      } ${category.name} category filter`}
                      className={`relative flex h-full min-h-[390px] w-full flex-col overflow-hidden bg-white text-left transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25 ${
                        isSelected
                          ? "border border-[#23745f] shadow-[0_20px_55px_rgba(35,116,95,0.14)]"
                          : "border border-[#d7e2de] shadow-[0_14px_40px_rgba(7,27,24,0.05)] hover:border-[#9fbbb0] hover:shadow-[0_20px_55px_rgba(7,27,24,0.10)]"
                      }`}
                    >
                      {/* Image */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e0e9e5]">
                        <img
                          src={category.image}
                          alt={category.name}
                          referrerPolicy="no-referrer"
                          loading={index < 6 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/55 via-transparent to-transparent" />

                        {/* Number */}
                        <span className="absolute left-4 top-4 border border-white/25 bg-[#061916]/60 px-2.5 py-1.5 font-[Manrope] text-[10px] font-bold tracking-[0.14em] text-white backdrop-blur-md">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {/* Selected indicator */}
                        {isSelected && (
                          <motion.span
                            initial={
                              shouldReduceMotion
                                ? false
                                : { opacity: 0, scale: 0.8 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute right-4 top-4 grid h-8 w-8 place-items-center bg-[#e8ff70] text-[#10201b]"
                            aria-hidden="true"
                          >
                            <Check size={16} strokeWidth={2.5} />
                          </motion.span>
                        )}

                        <span className="absolute bottom-4 left-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#dfffa0]">
                          {isSelected
                            ? "Filter selected"
                            : "Explore collection"}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-[Manrope] text-lg font-bold leading-6 tracking-[-0.025em] text-[#10201b] transition-colors group-hover:text-[#23745f]">
                          {category.name}
                        </h3>

                        <p className="mt-3 line-clamp-3 text-xs leading-5 text-[#697873]">
                          {category.benefit}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#e0e8e5] pt-5">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-[0.13em] ${
                              isSelected
                                ? "text-[#23745f]"
                                : "text-[#71817c]"
                            }`}
                          >
                            {isSelected
                              ? "Active filter"
                              : "View products"}
                          </span>

                          <span
                            className={`grid h-9 w-9 place-items-center border transition duration-300 ${
                              isSelected
                                ? "border-[#23745f] bg-[#23745f] text-white"
                                : "border-[#c8d8d2] text-[#23745f] group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white"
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

                      {/* Bottom accent */}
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

            {/* Mobile scrolling hint */}
            <div className="mt-3 flex items-center justify-between md:hidden">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#23745f]" />

                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#71817c]">
                  Swipe to explore
                </span>
              </div>

              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-1.5 w-8 bg-[#23745f]" />
                <span className="h-1.5 w-3 bg-[#cad7d2]" />
                <span className="h-1.5 w-3 bg-[#cad7d2]" />
              </div>
            </div>
          </div>
        ) : (
          <div className="border border-[#d7e2de] bg-white px-6 py-14 text-center">
            <Grid3X3
              size={32}
              className="mx-auto text-[#8ca198]"
              aria-hidden="true"
            />

            <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#10201b]">
              Categories are coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
              Product categories have not yet been added to the
              collection.
            </p>
          </div>
        )}

        {/* Information note */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#d6e2dd] pt-7 sm:flex-row sm:items-start">
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Categories are provided for easier product discovery. Always
            review individual product information, ingredients, directions
            and warnings before use.
          </p>

          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
            Clear product discovery
          </span>
        </div>
      </div>
    </section>
  );
};