import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  BadgeCheck,
  CheckCircle2,
  FlaskConical,
  Heart,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type TrustClaim = {
  icon: React.ElementType;
  label: string;
  title: string;
  description: string;
};

const trustClaims: TrustClaim[] = [
  {
    icon: FlaskConical,
    label: "Formulation",
    title: "Purposeful Ingredients",
    description:
      "Ingredients are selected for a clearly defined role with transparent product information.",
  },
  {
    icon: ShieldCheck,
    label: "Product Care",
    title: "Quality-Focused Development",
    description:
      "Products are developed with attention to formulation quality, usability and consistency.",
  },
  {
    icon: BadgeCheck,
    label: "Manufacturing",
    title: "Controlled Processes",
    description:
      "Products are manufactured using documented quality-control processes.",
  },
  {
    icon: Heart,
    label: "Responsibility",
    title: "Mindful Personal Care",
    description:
      "Clear ingredient lists help customers make more informed personal-care choices.",
  },
  {
    icon: LockKeyhole,
    label: "Checkout",
    title: "Protected Payments",
    description:
      "Transactions are processed through configured secure payment providers.",
  },
  {
    icon: CheckCircle2,
    label: "Support",
    title: "Clear Customer Assistance",
    description:
      "Accessible product information and support are available throughout the purchase journey.",
  },
];

export const CredibilitySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="credibility-strip"
      aria-labelledby="credibility-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-44 top-0 h-[400px] w-[400px] rounded-full bg-[#23745f]/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-44 right-0 h-[420px] w-[420px] rounded-full bg-[#e8ff70]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#d6e2dd] pb-7 md:flex-row md:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />

              <Sparkles size={15} aria-hidden="true" />

              Our standards
            </div>

            <h2
              id="credibility-heading"
              className="font-[Manrope] text-2xl font-bold leading-tight tracking-[-0.045em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Confidence at every
              <span className="text-[#23745f]">
                {" "}
                step of your routine.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#63736d] md:text-right">
            Clear product information, responsible quality practices and
            dependable support from discovery through checkout.
          </p>
        </motion.div>

        {/* Trust cards */}
        <div className="relative">
          <div
            className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-6 xl:gap-0"
            aria-label="Quality and customer service standards"
          >
            {trustClaims.map(
              (
                {
                  icon: Icon,
                  label,
                  title,
                  description,
                },
                index,
              ) => (
                <motion.article
                  key={title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.5,
                    delay: shouldReduceMotion
                      ? 0
                      : index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative flex min-h-[285px] min-w-[250px] snap-start flex-col border border-[#d8e3df] bg-white p-6 transition duration-300 hover:z-10 hover:border-[#9db9ae] hover:bg-[#f8faf9] hover:shadow-[0_20px_55px_rgba(7,27,24,0.10)] md:min-w-0 xl:border-r-0 xl:last:border-r ${
                    index === 0 ? "xl:border-l" : ""
                  }`}
                >
                  {/* Number and label */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#71817c]">
                      {label}
                    </span>

                    <span className="font-[Manrope] text-[10px] font-bold tracking-[0.14em] text-[#9aa9a4]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mt-7 grid h-12 w-12 place-items-center border border-[#c9dcd5] bg-[#eff7f4] text-[#23745f] transition duration-300 group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white">
                    <Icon
                      size={22}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-6 font-[Manrope] text-base font-bold leading-6 tracking-[-0.02em] text-[#10201b]">
                    {title}
                  </h3>

                  <p className="mt-3 text-xs leading-5 text-[#697873]">
                    {description}
                  </p>

                  <div className="mt-auto flex items-center gap-2 border-t border-[#e0e8e5] pt-5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#23745f]">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    Quality focused
                  </div>

                  {/* Hover accent */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#23745f] transition-transform duration-500 group-hover:scale-x-100"
                  />
                </motion.article>
              ),
            )}
          </div>

          {/* Mobile swipe indicator */}
          <div className="mt-3 flex items-center justify-between md:hidden">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#23745f]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#71817c]">
                Swipe to explore
              </span>
            </div>

            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-8 bg-[#23745f]" />
              <span className="h-1.5 w-3 bg-[#c8d6d1]" />
              <span className="h-1.5 w-3 bg-[#c8d6d1]" />
            </div>
          </div>
        </div>

        {/* Verification note */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#d6e2dd] pt-7 sm:flex-row sm:items-start">
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Testing, certification, manufacturing and formulation claims
            may differ by product. Review each product page and packaging
            for the standards, certifications and supporting information
            applicable to that specific product.
          </p>

          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
            Verify product details
          </span>
        </div>
      </div>
    </section>
  );
};