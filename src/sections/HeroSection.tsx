import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type HeroSlide = {
  id: string;
  eyebrow: string;
  headline: string;
  highlight: string;
  description: string;
  image: string;
  imagePosition: string;
  primaryCta: {
    label: string;
    targetId: string;
  };
  secondaryCta: {
    label: string;
    targetId: string;
  };
};

const slides: HeroSlide[] = [
  {
    id: "everyday-wellness",
    eyebrow: "Feel Better. Live Active.",
    headline: "Clinical-minded wellness",
    highlight: "made for real life.",
    description:
      "Thoughtfully developed personal-care and wellness products created to support comfort, recovery, rest and everyday routines.",
    image:
      "src/assets/bg.png",
    imagePosition: "center",
    primaryCta: {
      label: "Shop Best Sellers",
      targetId: "shop-section",
    },
    secondaryCta: {
      label: "Explore Your Routine",
      targetId: "shop-by-routine",
    },
  },
  {
    id: "sleep-routine",
    eyebrow: "A Calmer Evening Routine",
    headline: "Rest deeply.",
    highlight: "Wake refreshed.",
    description:
      "Discover magnesium-powered personal-care products designed to complement a calming evening and restorative wellness routine.",
    image:
      "src/assets/bg2.png",
    imagePosition: "center",
    primaryCta: {
      label: "Explore Sleep Care",
      targetId: "shop-by-concern",
    },
    secondaryCta: {
      label: "Find Your Routine",
      targetId: "shop-by-routine",
    },
  },
  {
    id: "active-recovery",
    eyebrow: "Movement & Recovery",
    headline: "Recover thoughtfully.",
    highlight: "Move confidently.",
    description:
      "Explore topical care, bath essentials and convenient product formats designed for post-activity comfort and everyday recovery.",
    image:
      "src/assets/bg3.png",
    imagePosition: "center",
    primaryCta: {
      label: "Shop Recovery Care",
      targetId: "shop-section",
    },
    secondaryCta: {
      label: "Compare Formulations",
      targetId: "shop-by-ingredient",
    },
  },
];

const AUTOPLAY_DELAY = 6500;

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isInteracting, setIsInteracting] = React.useState(false);

  const activeSlide = slides[currentSlide];

  const showPreviousSlide = React.useCallback(() => {
    setCurrentSlide((current) =>
      current === 0 ? slides.length - 1 : current - 1,
    );
  }, []);

  const showNextSlide = React.useCallback(() => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  }, []);

  React.useEffect(() => {
    if (
      !isPlaying ||
      isInteracting ||
      shouldReduceMotion
    ) {
      return;
    }

    const timer = window.setInterval(
      showNextSlide,
      AUTOPLAY_DELAY,
    );

    return () => window.clearInterval(timer);
  }, [
    isPlaying,
    isInteracting,
    shouldReduceMotion,
    showNextSlide,
  ]);

  const scrollToSection = (targetId: string) => {
    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLElement>,
  ) => {
    if (event.key === "ArrowLeft") {
      showPreviousSlide();
    }

    if (event.key === "ArrowRight") {
      showNextSlide();
    }
  };

  return (
    <section
      id="hero-slider"
      aria-roledescription="carousel"
      aria-label="Featured wellness collections"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsInteracting(false);
        }
      }}
      className="relative isolate min-h-[680px] w-full overflow-hidden bg-[#071b18] outline-none sm:min-h-[740px] lg:h-svh lg:min-h-[760px]"
    >
      {/* Slides */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeSlide.id}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, scale: 1.025 }
          }
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0"
        >
          <img
            src={activeSlide.image}
            alt=""
            aria-hidden="true"
            loading={currentSlide === 0 ? "eager" : "lazy"}
            fetchPriority={currentSlide === 0 ? "high" : "auto"}
            decoding="async"
            className="h-full w-full select-none object-cover"
            style={{
              objectPosition: activeSlide.imagePosition,
            }}
          />

          {/* Responsive readability overlays */}
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061916]/95 via-[#061916]/75 to-[#061916]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/75 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute -left-40 top-24 h-[440px] w-[440px] rounded-full bg-[#2e9175]/15 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#e8ff70]/[0.07] blur-[140px]"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[680px] w-full max-w-[1440px] items-center px-5 pb-36 pt-24 sm:min-h-[740px] sm:px-8 sm:pt-28 lg:h-svh lg:min-h-[760px] lg:px-12 lg:pb-32 lg:pt-24 xl:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 28 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -16 }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 0.65,
              delay: shouldReduceMotion ? 0 : 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-3xl"
          >
            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-3 border border-white/20 bg-white/[0.08] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c7f2df] backdrop-blur-md sm:text-xs">
              <Sparkles
                size={15}
                className="text-[#e8ff70]"
                aria-hidden="true"
              />
              {activeSlide.eyebrow}
            </div>

            {/* Heading */}
            <h1 className="font-[Manrope] text-[clamp(3.1rem,5vw,7rem)] font-extrabold leading-[0.94] tracking-[-0.06em] text-white">
              {activeSlide.headline}
              <span className="mt-2 block text-[#a9e8d0]">
                {activeSlide.highlight}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              {activeSlide.description}
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() =>
                  scrollToSection(
                    activeSlide.primaryCta.targetId,
                  )
                }
                className="group inline-flex min-h-14 items-center justify-center gap-2 bg-[#e8ff70] px-7 py-4 text-sm font-bold text-[#10201b] transition duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#e8ff70]/30 sm:text-base"
              >
                {activeSlide.primaryCta.label}

                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <button
                type="button"
                onClick={() =>
                  scrollToSection(
                    activeSlide.secondaryCta.targetId,
                  )
                }
                className="inline-flex min-h-14 items-center justify-center border border-white/30 bg-white/[0.07] px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition duration-300 hover:border-white hover:bg-white hover:text-[#10201b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/25 sm:text-base"
              >
                {activeSlide.secondaryCta.label}
              </button>
            </div>

            {/* Trust information */}
            <div className="mt-9 grid max-w-2xl gap-3 border-t border-white/15 pt-6 text-xs font-semibold text-white/60 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={17}
                  className="text-[#a9e8d0]"
                  aria-hidden="true"
                />
                Quality-focused personal care
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2
                  size={17}
                  className="text-[#a9e8d0]"
                  aria-hidden="true"
                />
                Clear ingredients and directions
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="absolute inset-x-0 bottom-0 z-30 border-t border-white/15 bg-transparent">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Pagination */}
          <div
            role="tablist"
            aria-label="Choose hero slide"
            className="flex min-w-0 flex-1 items-center gap-3"
          >
            {slides.map((slide, index) => {
              const isActive = currentSlide === index;

              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${index + 1}: ${slide.headline}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`relative h-1.5 overflow-hidden transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] ${
                    isActive
                      ? "w-14 bg-white/25"
                      : "w-6 bg-white/25 hover:bg-white/50"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${slide.id}-${isPlaying}-${isInteracting}`}
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 bg-[#e8ff70]"
                      initial={{ width: "0%" }}
                      animate={{
                        width:
                          isPlaying &&
                          !isInteracting &&
                          !shouldReduceMotion
                            ? "100%"
                            : "35%",
                      }}
                      transition={{
                        duration:
                          isPlaying &&
                          !isInteracting &&
                          !shouldReduceMotion
                            ? AUTOPLAY_DELAY / 1000
                            : 0.2,
                        ease: "linear",
                      }}
                    />
                  )}
                </button>
              );
            })}

            <span className="ml-2 hidden text-[10px] font-bold uppercase tracking-[0.15em] text-white/45 sm:block">
              {String(currentSlide + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {/* Previous, pause and next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={showPreviousSlide}
              aria-label="Previous hero slide"
              className="grid h-11 w-11 place-items-center border border-white/20 text-white/75 transition hover:border-white/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70]"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>

            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={() =>
                  setIsPlaying((playing) => !playing)
                }
                aria-label={
                  isPlaying
                    ? "Pause hero carousel"
                    : "Play hero carousel"
                }
                className="grid h-11 w-11 place-items-center border border-white/20 text-white/75 transition hover:border-white/50 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70]"
              >
                {isPlaying ? (
                  <Pause size={16} aria-hidden="true" />
                ) : (
                  <Play size={16} aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={showNextSlide}
              aria-label="Next hero slide"
              className="grid h-11 w-11 place-items-center bg-white text-[#10201b] transition hover:bg-[#e8ff70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70]"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Screen-reader announcement */}
      <p className="sr-only" aria-live="polite">
        Showing slide {currentSlide + 1} of {slides.length}:{" "}
        {activeSlide.headline} {activeSlide.highlight}
      </p>
    </section>
  );
};