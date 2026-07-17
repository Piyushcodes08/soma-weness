import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  HeartPulse,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type Principle = {
  number: string;
  icon: React.ElementType;
  title: string;
  description: string;
};

const principles: Principle[] = [
  {
    number: "01",
    icon: FlaskConical,
    title: "Purposeful Formulations",
    description:
      "Ingredients are selected for a clearly defined role, with transparent product information and straightforward formulations.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Practical by Design",
    description:
      "Convenient sprays, roll-ons, lotions and patches are designed to make personal care easier to include in everyday life.",
  },
  {
    number: "03",
    icon: HeartPulse,
    title: "Made for Daily Routines",
    description:
      "Our products are created around real moments—from morning preparation and post-activity care to calming evening rituals.",
  },
];

export const BrandPhilosophySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const scrollToResearch = (
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    const target = document.getElementById("expert-articles");

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="about-story"
      aria-labelledby="brand-philosophy-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-16 h-[440px] w-[440px] rounded-full bg-[#23745f]/10 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-52 right-0 h-[500px] w-[500px] rounded-full bg-[#e8ff70]/10 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          {/* Image panel */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: -30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#dbe7e2]">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=85&w=1200&auto=format&fit=crop"
                  alt="A person practising an everyday wellness routine"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/90 via-[#061916]/10 to-transparent" />

                {/* Image number */}
                <span className="absolute right-5 top-5 border border-white/25 bg-[#061916]/55 px-3 py-2 font-[Manrope] text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  Our philosophy
                </span>

                {/* Image statement */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <Leaf
                    size={24}
                    className="mb-4 text-[#dfffa0]"
                    aria-hidden="true"
                  />

                  <p className="max-w-md font-[Manrope] text-xl font-semibold leading-8 tracking-[-0.025em] text-white sm:text-2xl">
                    Wellness should fit naturally into active, modern
                    living.
                  </p>

                  <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a9e8d0]">
                    The Wellora approach
                  </p>
                </div>

                {/* Inner frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-white/20"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 right-5 hidden border border-[#cee0d8] bg-white px-5 py-4 shadow-[0_18px_45px_rgba(7,27,24,0.12)] sm:flex sm:items-center sm:gap-3">
                <span className="grid h-10 w-10 place-items-center bg-[#eaf4ef] text-[#23745f]">
                  <CheckCircle2 size={20} aria-hidden="true" />
                </span>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#71817c]">
                    Our focus
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#10201b]">
                    Clear and practical care
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Philosophy content */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: 30 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.75,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
            {/* Eyebrow */}
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />
              <Sparkles size={15} aria-hidden="true" />
              Why we exist
            </div>

            <h2
              id="brand-philosophy-heading"
              className="max-w-3xl font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Wellness made for
              <span className="block text-[#23745f]">
                real life.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Modern life can make personal care feel complicated. We
              believe wellness products should be understandable,
              dependable and easy to include in the routines you already
              have.
            </p>

            {/* Principles */}
            <div className="mt-10 border-t border-[#d5e1dc]">
              {principles.map(
                ({ number, icon: Icon, title, description }, index) => (
                  <motion.article
                    key={number}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 18 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.5,
                      delay: shouldReduceMotion ? 0 : index * 0.07,
                    }}
                    className="group grid grid-cols-[42px_1fr] gap-4 border-b border-[#d5e1dc] py-6 sm:grid-cols-[50px_1fr_auto] sm:gap-6"
                  >
                    <span className="pt-1 font-[Manrope] text-xs font-bold tracking-[0.14em] text-[#23745f]">
                      {number}
                    </span>

                    <div>
                      <h3 className="font-[Manrope] text-lg font-bold tracking-[-0.02em] text-[#10201b] sm:text-xl">
                        {title}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-6 text-[#697873] sm:leading-7">
                        {description}
                      </p>
                    </div>

                    <div className="col-start-2 row-start-2 grid h-11 w-11 place-items-center border border-[#c8dad3] bg-[#edf5f1] text-[#23745f] transition duration-300 group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white sm:col-start-3 sm:row-start-1">
                      <Icon
                        size={20}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>
                  </motion.article>
                ),
              )}
            </div>

            {/* Footer CTA */}
            <div className="mt-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-2">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-[#23745f]"
                  aria-hidden="true"
                />

                <p className="max-w-sm text-xs leading-5 text-[#697873]">
                  Clear product information with responsible,
                  evidence-conscious communication.
                </p>
              </div>

              <a
                href="#expert-articles"
                onClick={scrollToResearch}
                className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 border border-[#b9ccc5] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#10201b] transition duration-300 hover:border-[#23745f] hover:bg-[#23745f] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
              >
                Read our journal

                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Responsible information */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#d5e1dc] pt-7 lg:mt-20 lg:flex-row lg:items-start">
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Product benefits, testing and ingredient information can vary
            between formulations. Review each product page and label for
            applicable ingredients, directions, warnings and supporting
            information.
          </p>

          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
            Wellness with clarity
          </span>
        </div>
      </div>
    </section>
  );
};