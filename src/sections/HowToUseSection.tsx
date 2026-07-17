import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Info,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type ProductFormat =
  | "Sprays"
  | "Roll-ons"
  | "Patches"
  | "Lotions"
  | "Foot Soaks";

type FormatGuide = {
  eyebrow: string;
  title: string;
  description: string;
  steps: string[];
  safetyNote: string;
};

const formats: ProductFormat[] = [
  "Sprays",
  "Roll-ons",
  "Patches",
  "Lotions",
  "Foot Soaks",
];

const formatGuidelines: Record<ProductFormat, FormatGuide> = {
  Sprays: {
    eyebrow: "Topical spray guidance",
    title: "Using wellness sprays responsibly",
    description:
      "Spray instructions vary by formulation. Always follow the quantity, frequency and application area printed on the individual product label.",
    steps: [
      "Read the complete product label, directions and warnings before the first application.",
      "Apply only to the areas and skin conditions permitted by the product instructions.",
      "Wash your hands after application and avoid transferring the formulation to your eyes or other sensitive areas.",
    ],
    safetyNote:
      "Do not apply to broken, irritated or freshly shaved skin unless the product label expressly allows it. Stop use if unexpected irritation or discomfort occurs.",
  },

  "Roll-ons": {
    eyebrow: "Roll-on guidance",
    title: "Clean and controlled application",
    description:
      "Roll-on products provide targeted application, but permitted areas and usage frequency depend on the specific formulation.",
    steps: [
      "Check the product label to confirm where and how frequently the roll-on may be applied.",
      "Apply the roll-on only to clean, intact skin using the amount directed on the packaging.",
      "Replace the cap securely after use and avoid sharing personal roll-on products.",
    ],
    safetyNote:
      "Keep the applicator away from eyes, lips and other sensitive areas. Do not use more frequently than the individual product label recommends.",
  },

  Patches: {
    eyebrow: "Patch guidance",
    title: "Secure application and removal",
    description:
      "Patch ingredients, adhesive strength and permitted wear duration can differ substantially between products.",
    steps: [
      "Read the product label to confirm the intended application area and maximum wear time.",
      "Apply the patch to clean, completely dry and intact skin as directed.",
      "Remove the patch according to the instructions and dispose of it safely away from children and pets.",
    ],
    safetyNote:
      "Remove the patch if significant irritation develops. Do not exceed the labelled wear duration or reuse a single-use patch.",
  },

  Lotions: {
    eyebrow: "Lotion guidance",
    title: "A considered personal-care routine",
    description:
      "The correct amount and application schedule depend on the lotion’s ingredients, intended use and product directions.",
    steps: [
      "Review the complete ingredient list and product directions before use.",
      "Apply the labelled amount to the permitted area of clean, intact skin.",
      "Allow the product to absorb and wash your hands afterward unless the hands are the intended application area.",
    ],
    safetyNote:
      "Use externally only unless the product expressly states otherwise. Discontinue use if unexpected irritation occurs.",
  },

  "Foot Soaks": {
    eyebrow: "Foot-soak guidance",
    title: "Prepare your soak carefully",
    description:
      "Soak quantity, water temperature and duration should always follow the specific product packaging.",
    steps: [
      "Check the label for the recommended product quantity, water volume and soak duration.",
      "Use comfortably warm—not excessively hot—water and dissolve the product as directed.",
      "After the soak, rinse or dry your feet according to the product instructions and clean the basin.",
    ],
    safetyNote:
      "Do not use on injured or significantly irritated skin unless advised by an appropriate healthcare professional. Stop if the soak causes discomfort.",
  },
};

export const HowToUseSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [activeFormat, setActiveFormat] =
    React.useState<ProductFormat>("Sprays");

  const activeGuide = formatGuidelines[activeFormat];

  const scrollToProducts = () => {
    document.getElementById("shop-section")?.scrollIntoView({
      behavior: shouldReduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="how-to-use"
      aria-labelledby="usage-guidance-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[460px] w-[460px] rounded-full bg-[#23745f]/10 blur-[145px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-52 right-0 h-[500px] w-[500px] rounded-full bg-[#e8ff70]/10 blur-[160px]"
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

              <ListChecks size={16} aria-hidden="true" />

              Product-use guidance
            </div>

            <h2
              id="usage-guidance-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Better routines begin
              <span className="block text-[#23745f]">
                with clear directions.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Explore general handling guidance for different product
              formats. The instructions and warnings on the individual
              product label always take priority.
            </p>
          </div>

          <div className="flex items-start gap-3 border-l border-[#c8d7d1] pl-5">
            <ShieldCheck
              size={18}
              className="mt-0.5 shrink-0 text-[#23745f]"
              aria-hidden="true"
            />

            <p className="max-w-xs text-xs leading-5 text-[#71817c]">
              Never exceed the amount, frequency or wear time stated on
              the product packaging.
            </p>
          </div>
        </motion.div>

        {/* Interactive guide */}
        <div className="grid overflow-hidden border border-[#d5e1dc] bg-white shadow-[0_24px_70px_rgba(7,27,24,0.08)] lg:grid-cols-[330px_1fr]">
          {/* Format navigation */}
          <div className="border-b border-[#d5e1dc] bg-[#071b18] p-5 text-white sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.17em] text-[#a9e8d0]">
              Select product format
            </p>

            <div
              role="tablist"
              aria-label="Choose a product format"
              className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {formats.map((format, index) => {
                const isActive = activeFormat === format;

                return (
                  <button
                    key={format}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="active-format-guide"
                    onClick={() => setActiveFormat(format)}
                    className={`group flex min-h-14 min-w-[180px] shrink-0 items-center justify-between gap-4 border px-4 py-3 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] lg:min-w-0 lg:w-full ${
                      isActive
                        ? "border-[#e8ff70] bg-[#e8ff70] text-[#10201b]"
                        : "border-white/15 bg-white/[0.04] text-white/70 hover:border-[#a9e8d0]/50 hover:bg-white/[0.08] hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-[Manrope] text-[10px] font-bold tracking-[0.13em] ${
                          isActive
                            ? "text-[#23745f]"
                            : "text-white/35"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="text-sm font-bold">
                        {format}
                      </span>
                    </span>

                    {isActive ? (
                      <CheckCircle2
                        size={17}
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronRight
                        size={17}
                        className="transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 hidden border-t border-white/15 pt-6 lg:block">
              <div className="flex items-start gap-2">
                <Info
                  size={15}
                  className="mt-0.5 shrink-0 text-[#a9e8d0]"
                  aria-hidden="true"
                />

                <p className="text-xs leading-5 text-white/45">
                  This section provides general format guidance—not
                  product-specific dosing or medical advice.
                </p>
              </div>
            </div>
          </div>

          {/* Active guide */}
          <div
            id="active-format-guide"
            role="tabpanel"
            className="min-h-[560px] p-6 sm:p-8 lg:p-10 xl:p-12"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFormat}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 16 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.35,
                }}
              >
                <div className="border-b border-[#dce6e2] pb-7">
                  <div className="mb-3 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#23745f]">
                    <Sparkles size={14} aria-hidden="true" />
                    {activeGuide.eyebrow}
                  </div>

                  <h3 className="font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.04em] text-[#10201b] sm:text-4xl">
                    {activeGuide.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[#63736d]">
                    {activeGuide.description}
                  </p>
                </div>

                {/* Steps */}
                <div className="mt-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#71817c]">
                    General handling steps
                  </p>

                  <ol className="mt-3 border-t border-[#dce6e2]">
                    {activeGuide.steps.map((step, index) => (
                      <li
                        key={step}
                        className="group grid grid-cols-[42px_1fr] gap-4 border-b border-[#dce6e2] py-5 sm:grid-cols-[50px_1fr_auto] sm:gap-6"
                      >
                        <span className="pt-0.5 font-[Manrope] text-xs font-bold tracking-[0.13em] text-[#23745f]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <p className="text-sm font-medium leading-7 text-[#52615c]">
                          {step}
                        </p>

                        <span className="col-start-2 row-start-2 grid h-9 w-9 place-items-center border border-[#c9dad3] bg-[#eff7f4] text-[#23745f] transition group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white sm:col-start-3 sm:row-start-1">
                          <CheckCircle2
                            size={15}
                            aria-hidden="true"
                          />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Safety note */}
                <div className="mt-7 border border-[#ead9a9] bg-[#fff9e9] p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center bg-[#ffefbe] text-[#8b5b08]">
                      <AlertTriangle
                        size={19}
                        aria-hidden="true"
                      />
                    </span>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#81580d]">
                        Important safety guidance
                      </p>

                      <p className="mt-2 text-xs font-medium leading-6 text-[#715f38] sm:text-sm">
                        {activeGuide.safetyNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Product CTA */}
                <div className="mt-7 flex flex-col justify-between gap-4 border-t border-[#dce6e2] pt-6 sm:flex-row sm:items-center">
                  <p className="max-w-md text-xs leading-5 text-[#71817c]">
                    Check the individual product page for its complete
                    directions, warnings and ingredient information.
                  </p>

                  <button
                    type="button"
                    onClick={scrollToProducts}
                    className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 bg-[#23745f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
                  >
                    View products

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 flex items-start gap-3 border-t border-[#d6e2dd] pt-7">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-[#23745f]"
            aria-hidden="true"
          />

          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            General format guidance cannot replace the directions for a
            specific formulation. Product labels and advice from an
            appropriate healthcare professional take priority where
            applicable.
          </p>
        </div>
      </div>
    </section>
  );
};