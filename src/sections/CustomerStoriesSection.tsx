import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  Check,
  Filter,
  MessageSquareText,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { reviews } from "../data/mockData";

const ALL_CONCERNS = "All";

export const CustomerStoriesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [activeConcernFilter, setActiveConcernFilter] =
    React.useState<string>(ALL_CONCERNS);

  /*
   * Build filters from current review data so the UI never displays
   * categories that contain no reviews.
   */
  const concernFilters = React.useMemo(() => {
    const uniqueConcerns = reviews
      .map((review) => review.concern?.trim())
      .filter(
        (concern): concern is string => Boolean(concern),
      );

    return [
      ALL_CONCERNS,
      ...Array.from(new Set(uniqueConcerns)),
    ];
  }, []);

  const filteredReviews = React.useMemo(() => {
    if (activeConcernFilter === ALL_CONCERNS) {
      return reviews;
    }

    return reviews.filter(
      (review) => review.concern === activeConcernFilter,
    );
  }, [activeConcernFilter]);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce(
          (total, review) =>
            total +
            Math.min(5, Math.max(0, review.rating)),
          0,
        ) / reviews.length
      : 0;

  return (
    <section
      id="customer-stories"
      aria-labelledby="customer-stories-heading"
      className="relative isolate overflow-hidden bg-[#071b18] py-16 text-white sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[480px] w-[480px] rounded-full bg-[#2e9175]/15 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-56 right-0 h-[520px] w-[520px] rounded-full bg-[#e8ff70]/[0.08] blur-[165px]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Header */}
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
          className="mb-10 grid gap-8 border-b border-white/15 pb-9 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a9e8d0]">
              <span className="h-px w-8 bg-[#a9e8d0]" />

              <MessageSquareText size={16} aria-hidden="true" />

              Customer stories
            </div>

            <h2
              id="customer-stories-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.04] tracking-[-0.05em] text-white sm:text-3xl lg:text-4xl"
            >
              Real routines.
              <span className="block text-[#a9e8d0]">
                Personal experiences.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
              Read how customers include Soma Wellness products in their
              personal-care, movement and evening routines.
            </p>
          </div>

          {/* Review summary */}
          <div className="grid grid-cols-2 border border-white/15 bg-white/[0.04] backdrop-blur-sm">
            <div className="border-r border-white/15 px-5 py-4 sm:px-7">
              <p className="font-[Manrope] text-3xl font-bold text-white">
                {averageRating.toFixed(1)}
                <span className="ml-1 text-sm font-medium text-white/40">
                  / 5
                </span>
              </p>

              <div
                className="mt-2 flex gap-0.5 text-[#e8ff70]"
                aria-label={`${averageRating.toFixed(
                  1,
                )} out of 5 average rating`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={13}
                    fill={
                      index < Math.round(averageRating)
                        ? "currentColor"
                        : "none"
                    }
                    className={
                      index < Math.round(averageRating)
                        ? ""
                        : "text-white/25"
                    }
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.15em] text-white/40">
                Average rating
              </p>
            </div>

            <div className="px-5 py-4 sm:px-7">
              <p className="font-[Manrope] text-3xl font-bold text-white">
                {reviews.length}
              </p>

              <div className="mt-2 flex items-center gap-1.5 text-[#a9e8d0]">
                <MessageSquareText
                  size={14}
                  aria-hidden="true"
                />

                <span className="text-xs font-semibold">
                  Experiences
                </span>
              </div>

              <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.15em] text-white/40">
                Published reviews
              </p>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            <Filter
              size={14}
              className="text-[#a9e8d0]"
              aria-hidden="true"
            />

            Filter customer stories
          </div>

          <div
            role="tablist"
            aria-label="Filter reviews by concern"
            className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible lg:pb-0"
          >
            {concernFilters.map((concern) => {
              const isActive =
                activeConcernFilter === concern;

              return (
                <button
                  key={concern}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() =>
                    setActiveConcernFilter(concern)
                  }
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 border px-4 py-2.5 text-xs font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#a9e8d0]/20 ${
                    isActive
                      ? "border-[#e8ff70] bg-[#e8ff70] text-[#10201b]"
                      : "border-white/20 bg-white/[0.04] text-white/65 hover:border-[#a9e8d0]/60 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <Check size={14} aria-hidden="true" />
                  )}

                  {concern}
                </button>
              );
            })}
          </div>
        </div>

        {/* Review grid */}
        <AnimatePresence mode="wait">
          {filteredReviews.length > 0 ? (
            <motion.div
              key={activeConcernFilter}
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
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredReviews.map((review, index) => {
                const normalizedRating = Math.round(
                  Math.min(5, Math.max(0, review.rating)),
                );

                return (
                  <motion.article
                    key={review.id}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 20 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.45,
                      delay: shouldReduceMotion
                        ? 0
                        : (index % 3) * 0.06,
                    }}
                    className="group relative flex min-h-[400px] flex-col border border-white/15 bg-white/[0.055] p-6 backdrop-blur-md transition duration-500 hover:border-[#a9e8d0]/45 hover:bg-white/[0.08] sm:p-7"
                  >
                    {/* Rating and quote */}
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <div
                          className="flex gap-1 text-[#e8ff70]"
                          aria-label={`${normalizedRating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map(
                            (_, starIndex) => (
                              <Star
                                key={starIndex}
                                size={15}
                                strokeWidth={1.7}
                                fill={
                                  starIndex < normalizedRating
                                    ? "currentColor"
                                    : "none"
                                }
                                className={
                                  starIndex < normalizedRating
                                    ? ""
                                    : "text-white/25"
                                }
                                aria-hidden="true"
                              />
                            ),
                          )}
                        </div>

                        <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.14em] text-white/35">
                          {normalizedRating}.0 rating
                        </p>
                      </div>

                      <Quote
                        size={34}
                        strokeWidth={1.2}
                        className="text-[#a9e8d0]/30 transition group-hover:text-[#a9e8d0]/60"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Review */}
                    <blockquote className="mt-7 flex flex-1 flex-col">
                      <h3 className="font-[Manrope] text-xl font-bold leading-7 tracking-[-0.025em] text-white">
                        “{review.title}”
                      </h3>

                      <p className="mt-4 line-clamp-6 text-sm leading-7 text-white/60">
                        {review.testimonial}
                      </p>
                    </blockquote>

                    {/* Concern and product */}
                    <div className="mt-7 border-y border-white/15 py-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/35">
                        Product included in routine
                      </p>

                      <p className="mt-1.5 line-clamp-1 text-sm font-semibold text-[#a9e8d0]">
                        {review.productUsedName}
                      </p>

                      {review.usageDuration && (
                        <p className="mt-1 text-xs text-white/40">
                          Reported use: {review.usageDuration}
                        </p>
                      )}
                    </div>

                    {/* Customer */}
                    <div className="mt-5 flex items-center gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center border border-[#a9e8d0]/30 bg-[#a9e8d0]/10 font-[Manrope] text-xs font-bold uppercase text-[#a9e8d0]">
                        {review.avatar}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4 className="truncate text-sm font-bold text-white">
                          {review.customerName}
                        </h4>

                        <p className="mt-0.5 truncate text-xs text-white/40">
                          {review.city}
                          {review.concern
                            ? ` · ${review.concern}`
                            : ""}
                        </p>
                      </div>
                    </div>

                    {/* Hover accent */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#e8ff70] transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 15 }
              }
              animate={{ opacity: 1, y: 0 }}
              className="border border-white/15 bg-white/[0.04] px-6 py-14 text-center"
            >
              <MessageSquareText
                size={32}
                className="mx-auto text-[#a9e8d0]"
                aria-hidden="true"
              />

              <h3 className="mt-4 font-[Manrope] text-xl font-bold text-white">
                No stories found
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/50">
                There are currently no customer stories for this filter.
              </p>

              <button
                type="button"
                onClick={() =>
                  setActiveConcernFilter(ALL_CONCERNS)
                }
                className="mt-6 bg-[#e8ff70] px-5 py-3 text-sm font-bold text-[#10201b]"
              >
                View all stories
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonial disclaimer */}
        <div className="mt-8 flex items-start gap-3 border-t border-white/15 pt-7">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-[#a9e8d0]"
            aria-hidden="true"
          />

          <p className="max-w-4xl text-xs leading-5 text-white/40">
            Customer testimonials describe personal experiences. Individual
            outcomes may vary, and reviews should not be interpreted as
            medical advice, clinical evidence or a guarantee of results.
          </p>
        </div>
      </div>
    </section>
  );
};