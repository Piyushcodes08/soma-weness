import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Clock,
  FileText,
  ShieldCheck,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { articles } from "../data/mockData";

type Article = (typeof articles)[number];

export const ExpertContentSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [selectedArticle, setSelectedArticle] =
    React.useState<Article | null>(null);

  const closeButtonRef =
    React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!selectedArticle) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedArticle(null);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [selectedArticle]);

  return (
    <>
      <section
        id="expert-articles"
        aria-labelledby="expert-content-heading"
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

                <BookOpen size={16} aria-hidden="true" />

                Educational journal
              </div>

              <h2
                id="expert-content-heading"
                className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
              >
                Understand the
                <span className="block text-[#23745f]">
                  thinking behind your routine.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
                Explore ingredient education, practical routine guidance
                and evidence-conscious wellness content from our listed
                contributors.
              </p>
            </div>

            <div className="flex items-start gap-3 border-l border-[#c8d7d1] pl-5">
              <FileText
                size={17}
                className="mt-0.5 shrink-0 text-[#23745f]"
                aria-hidden="true"
              />

              <p className="max-w-xs text-xs leading-5 text-[#71817c]">
                Select an article to open its available reading preview.
              </p>
            </div>
          </motion.div>

          {/* Articles */}
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {articles.map((article, index) => (
                <motion.article
                  key={article.id}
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
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    aria-label={`Open article preview: ${article.title}`}
                    className="relative flex h-full min-h-[500px] w-full flex-col bg-white text-left shadow-[0_16px_45px_rgba(7,27,24,0.06)] transition duration-500 hover:shadow-[0_24px_65px_rgba(7,27,24,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#dfe8e4]">
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        referrerPolicy="no-referrer"
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/65 via-transparent to-black/5" />

                      {/* Reading time */}
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 border border-white/25 bg-[#061916]/65 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                        <Clock
                          size={13}
                          className="text-[#dfffa0]"
                          aria-hidden="true"
                        />

                        {article.readingTime}
                      </span>

                      {/* Number */}
                      <span className="absolute right-4 top-4 font-[Manrope] text-xs font-bold tracking-[0.14em] text-white/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col border border-t-0 border-[#d7e2de] p-6">
                      <div className="flex items-start gap-2">
                        <UserRound
                          size={15}
                          className="mt-0.5 shrink-0 text-[#23745f]"
                          aria-hidden="true"
                        />

                        <div className="min-w-0">
                          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#71817c]">
                            Listed contributor
                          </p>

                          <p className="mt-1 line-clamp-1 text-xs font-semibold text-[#23745f]">
                            {article.expertName}
                            {article.expertQualification
                              ? ` · ${article.expertQualification}`
                              : ""}
                          </p>
                        </div>
                      </div>

                      <h3 className="mt-5 font-[Manrope] text-xl font-bold leading-7 tracking-[-0.03em] text-[#10201b] transition-colors group-hover:text-[#23745f] sm:text-2xl">
                        {article.title}
                      </h3>

                      <p className="mt-4 line-clamp-4 text-sm leading-6 text-[#697873]">
                        {article.excerpt}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#e0e8e5] pt-5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#23745f]">
                          Read preview
                        </span>

                        <span className="grid h-10 w-10 place-items-center border border-[#c7d7d1] text-[#23745f] transition duration-300 group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white">
                          <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>

                    {/* Hover line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#23745f] transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </button>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="border border-[#d7e2de] bg-white px-6 py-14 text-center">
              <BookOpen
                size={34}
                className="mx-auto text-[#8ca198]"
                aria-hidden="true"
              />

              <h3 className="mt-5 font-[Manrope] text-xl font-bold text-[#10201b]">
                Educational articles are coming soon
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
                No journal articles have been published yet.
              </p>
            </div>
          )}

          {/* Disclaimer */}
          <div className="mt-8 flex items-start gap-3 border-t border-[#d6e2dd] pt-7">
            <ShieldCheck
              size={17}
              className="mt-0.5 shrink-0 text-[#23745f]"
              aria-hidden="true"
            />

            <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
              Journal content is provided for general educational purposes.
              It is not a substitute for diagnosis, treatment or advice
              from a qualified healthcare professional. Contributor
              credentials should be independently verified before displaying
              medical-review or certification claims.
            </p>
          </div>
        </div>
      </section>

      {/* Article preview modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-[120]">
            <motion.button
              type="button"
              aria-label="Close article preview"
              onClick={() => setSelectedArticle(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
              }}
              className="absolute inset-0 h-full w-full cursor-default bg-[#061614]/75 backdrop-blur-[4px]"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="article-preview-title"
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 28, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20, scale: 0.985 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-x-4 top-1/2 max-h-[90dvh] -translate-y-1/2 overflow-y-auto bg-white shadow-[0_30px_100px_rgba(0,0,0,0.30)] sm:inset-x-8 lg:left-1/2 lg:right-auto lg:w-full lg:max-w-4xl lg:-translate-x-1/2"
            >
              {/* Modal image */}
              <div className="relative aspect-[16/7] min-h-[230px] overflow-hidden bg-[#dfe8e4]">
                <img
                  src={selectedArticle.thumbnail}
                  alt={selectedArticle.title}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/80 via-transparent to-black/10" />

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article preview"
                  className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-white/25 bg-[#061916]/60 text-white backdrop-blur-md transition hover:bg-white hover:text-[#10201b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/25"
                >
                  <X size={19} aria-hidden="true" />
                </button>

                <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#dfffa0] sm:bottom-7 sm:left-7">
                  <Clock size={14} aria-hidden="true" />
                  {selectedArticle.readingTime}
                </span>
              </div>

              {/* Modal content */}
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#23745f]">
                  <Sparkles size={14} aria-hidden="true" />
                  Article preview
                </div>

                <h2
                  id="article-preview-title"
                  className="mt-4 max-w-3xl font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.045em] text-[#10201b] sm:text-4xl"
                >
                  {selectedArticle.title}
                </h2>

                <div className="mt-5 flex items-start gap-2 border-y border-[#dce6e2] py-4">
                  <UserRound
                    size={16}
                    className="mt-0.5 shrink-0 text-[#23745f]"
                    aria-hidden="true"
                  />

                  <p className="text-sm text-[#63736d]">
                    Contributor:{" "}
                    <strong className="font-semibold text-[#10201b]">
                      {selectedArticle.expertName}
                    </strong>

                    {selectedArticle.expertQualification &&
                      ` · ${selectedArticle.expertQualification}`}
                  </p>
                </div>

                <p className="mt-7 text-base leading-8 text-[#52615c]">
                  {selectedArticle.excerpt}
                </p>

                <div className="mt-8 border-l-2 border-[#23745f] bg-[#f3f7f5] px-5 py-4">
                  <p className="text-xs leading-6 text-[#63736d]">
                    This preview displays only the article content currently
                    available in your data source. Connect the component to
                    your CMS or add a full-content field before offering the
                    complete article.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="mt-8 bg-[#23745f] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#195c4b]"
                >
                  Close preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};