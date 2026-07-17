import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  BadgeCheck,
  Newspaper,
  Quote,
  ShieldCheck,
} from "lucide-react";

export type PressMention = {
  id: string;
  publication: string;
  quote: string;
  publishedLabel: string;
  sourceUrl: string;
};

type PressSectionProps = {
  mentions?: PressMention[];
};

export const PressSection: React.FC<PressSectionProps> = ({
  mentions = [],
}) => {
  const shouldReduceMotion = useReducedMotion();

  const verifiedMentions = React.useMemo(
    () =>
      mentions.filter(
        (mention) =>
          mention.id &&
          mention.publication.trim() &&
          mention.quote.trim() &&
          mention.publishedLabel.trim() &&
          /^https?:\/\//i.test(mention.sourceUrl),
      ),
    [mentions],
  );

  return (
    <section
      id="press-section"
      aria-labelledby="press-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -right-48 top-0 h-[440px] w-[440px] rounded-full bg-[#23745f]/10 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-48 left-0 h-[460px] w-[460px] rounded-full bg-[#e8ff70]/10 blur-[150px]"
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

              <Newspaper size={16} aria-hidden="true" />

              Press and editorial
            </div>

            <h2
              id="press-heading"
              className="font-[Manrope] text-4xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-5xl lg:text-6xl"
            >
              Soma Wellness
              <span className="block text-[#23745f]">
                in the press.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Read independently published editorial coverage and press
              mentions from external publications.
            </p>
          </div>

          <div className="flex items-start gap-3 border-l border-[#c8d7d1] pl-5">
            <BadgeCheck
              size={18}
              className="mt-0.5 shrink-0 text-[#23745f]"
              aria-hidden="true"
            />

            <p className="max-w-xs text-xs leading-5 text-[#71817c]">
              Every displayed mention should link directly to its original
              published source.
            </p>
          </div>
        </motion.div>

        {verifiedMentions.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {verifiedMentions.map((mention, index) => (
              <motion.article
                key={mention.id}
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
                    : (index % 3) * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative min-w-0"
              >
                <a
                  href={mention.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Read the original ${mention.publication} article`}
                  className="relative flex h-full min-h-[390px] flex-col overflow-hidden border border-[#d7e2de] bg-white p-6 shadow-[0_16px_45px_rgba(7,27,24,0.06)] transition duration-500 hover:border-[#a5bdb4] hover:shadow-[0_24px_65px_rgba(7,27,24,0.11)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25 sm:p-7"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#71817c]">
                        External publication
                      </p>

                      <h3 className="mt-2 font-[Manrope] text-lg font-bold tracking-[-0.025em] text-[#10201b] transition-colors group-hover:text-[#23745f]">
                        {mention.publication}
                      </h3>
                    </div>

                    <span className="font-[Manrope] text-[10px] font-bold tracking-[0.14em] text-[#9baaa5]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Quote */}
                  <div className="mt-8">
                    <Quote
                      size={38}
                      strokeWidth={1.2}
                      className="text-[#23745f]/20 transition-colors group-hover:text-[#23745f]/45"
                      aria-hidden="true"
                    />

                    <blockquote className="mt-5">
                      <p className="text-base font-medium leading-8 text-[#52615c]">
                        “{mention.quote}”
                      </p>
                    </blockquote>
                  </div>

                  {/* Footer */}
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#e0e8e5] pt-5">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a9994]">
                        Published
                      </p>

                      <p className="mt-1 text-xs font-semibold text-[#63736d]">
                        {mention.publishedLabel}
                      </p>
                    </div>

                    <span className="grid h-10 w-10 place-items-center border border-[#c7d7d1] text-[#23745f] transition duration-300 group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white">
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Hover accent */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#23745f] transition-transform duration-500 group-hover:scale-x-100"
                  />
                </a>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="grid overflow-hidden border border-[#d7e2de] bg-white lg:grid-cols-[230px_1fr]">
            <div className="flex min-h-[210px] items-center justify-center bg-[#071b18] text-[#a9e8d0]">
              <Newspaper
                size={54}
                strokeWidth={1.2}
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#23745f]">
                Press archive
              </p>

              <h3 className="mt-3 font-[Manrope] text-2xl font-bold tracking-[-0.035em] text-[#10201b] sm:text-3xl">
                Verified press mentions will appear here.
              </h3>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#71817c]">
                No source-linked press coverage has been provided. Add only
                genuine quotations with direct links to the original
                published articles.
              </p>
            </div>
          </div>
        )}

        {/* Attribution notice */}
        <div className="mt-8 flex items-start gap-3 border-t border-[#d6e2dd] pt-7">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-[#23745f]"
            aria-hidden="true"
          />

          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Publication names and quotations remain the property of their
            respective owners. Quotations should be reproduced accurately,
            used within permitted limits and linked to their original
            context. Editorial coverage does not necessarily constitute a
            medical or product endorsement.
          </p>
        </div>
      </div>
    </section>
  );
};