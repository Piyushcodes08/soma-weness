import React from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight,
  Instagram,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useApp } from "../context/AppContext";

type CommunityPost = {
  id: string;
  image: string;
  label: string;
  category: string;
};

type CommunitySectionProps = {
  instagramUrl?: string;
  instagramHandle?: string;
  communityHashtag?: string;
};

const communityPosts: CommunityPost[] = [
  {
    id: "p-1",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=85&w=900&auto=format&fit=crop",
    label: "A mindful start to an active morning",
    category: "Morning Routine",
  },
  {
    id: "p-2",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=85&w=900&auto=format&fit=crop",
    label: "Post-activity personal-care essentials",
    category: "Active Recovery",
  },
  {
    id: "p-3",
    image:
      "https://images.unsplash.com/photo-1511295742364-927d44ffca12?q=85&w=900&auto=format&fit=crop",
    label: "Creating a calmer evening ritual",
    category: "Evening Routine",
  },
  {
    id: "p-4",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=85&w=900&auto=format&fit=crop",
    label: "Everyday moments of calm and balance",
    category: "Daily Wellness",
  },
];

export const CommunitySection: React.FC<
  CommunitySectionProps
> = ({
  instagramUrl,
  instagramHandle = "@SomaWellness",
  communityHashtag = "#LiveBetterEveryDay",
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { showToast } = useApp();

  const openInstagram = () => {
    if (!instagramUrl) {
      showToast(
        "Instagram profile link has not been configured yet.",
        "info",
      );
      return;
    }

    const instagramWindow = window.open(
      instagramUrl,
      "_blank",
      "noopener,noreferrer",
    );

    if (!instagramWindow) {
      showToast(
        "Your browser blocked the new tab. Please allow pop-ups and try again.",
        "error",
      );
    }
  };

  return (
    <section
      id="community-section"
      aria-labelledby="community-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[440px] w-[440px] rounded-full bg-[#23745f]/10 blur-[140px]"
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

              <Instagram size={15} aria-hidden="true" />

              Community stories
            </div>

            <h2
              id="community-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Wellness shared
              <span className="block text-[#23745f]">
                by our community.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Share the personal-care routines, movement rituals and
              everyday wellness moments that help you feel more connected
              to your day.
            </p>
          </div>

          <div className="border-l border-[#c7d7d1] pl-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#71817c]">
              Community hashtag
            </p>

            <p className="mt-2 font-[Manrope] text-lg font-bold text-[#23745f]">
              {communityHashtag}
            </p>
          </div>
        </motion.div>

        {/* Community gallery */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {communityPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 24 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative min-w-0"
            >
              <button
                type="button"
                onClick={openInstagram}
                aria-label={`View ${post.label} on Instagram`}
                className="relative block aspect-[4/5] w-full overflow-hidden bg-[#dce7e2] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
              >
                <img
                  src={post.image}
                  alt={post.label}
                  referrerPolicy="no-referrer"
                  loading={index < 4 ? "eager" : "lazy"}
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/90 via-[#061916]/10 to-black/5" />

                {/* Post number */}
                <span className="absolute right-4 top-4 border border-white/25 bg-[#061916]/55 px-2.5 py-1.5 font-[Manrope] text-[10px] font-bold tracking-[0.14em] text-white backdrop-blur-md">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Instagram icon */}
                <span className="absolute left-4 top-4 grid h-9 w-9 place-items-center border border-white/25 bg-white/10 text-white backdrop-blur-md transition duration-300 group-hover:bg-white group-hover:text-[#10201b]">
                  <Instagram size={17} aria-hidden="true" />
                </span>

                {/* Post content */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#dfffa0] sm:text-[10px]">
                    {post.category}
                  </p>

                  <h3 className="mt-2 line-clamp-2 font-[Manrope] text-sm font-bold leading-5 text-white sm:text-lg sm:leading-6">
                    {post.label}
                  </h3>

                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
                    <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-white/60 sm:text-[10px]">
                      View community
                    </span>

                    <ArrowUpRight
                      size={16}
                      className="text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Hover accent */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#e8ff70] transition-transform duration-500 group-hover:scale-x-100"
                />
              </button>
            </motion.article>
          ))}
        </div>

        {/* CTA panel */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
          }}
          className="mt-6 grid overflow-hidden border border-[#d4e1dc] bg-white lg:grid-cols-[1fr_auto]"
        >
          <div className="flex items-start gap-4 p-6 sm:items-center sm:p-8">
            <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#eaf4ef] text-[#23745f]">
              <MessageCircle size={22} aria-hidden="true" />
            </span>

            <div>
              <div className="flex items-center gap-2">
                <Sparkles
                  size={14}
                  className="text-[#23745f]"
                  aria-hidden="true"
                />

                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#23745f]">
                  Share your routine
                </p>
              </div>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#63736d]">
                Follow {instagramHandle} and use{" "}
                <strong className="font-semibold text-[#10201b]">
                  {communityHashtag}
                </strong>{" "}
                when sharing a public wellness or personal-care moment.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openInstagram}
            className="group inline-flex min-h-16 items-center justify-center gap-2 border-t border-[#d4e1dc] bg-[#23745f] px-8 py-5 text-sm font-bold text-white transition duration-300 hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#a9e8d0] lg:min-w-[275px] lg:border-l lg:border-t-0"
          >
            <Instagram size={18} aria-hidden="true" />

            Follow {instagramHandle}

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </motion.div>

        {/* Community notice */}
        <div className="mt-7 border-t border-[#d6e2dd] pt-6">
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Public posts using the community hashtag may be considered for
            resharing only with appropriate permission. Social media content
            is not a channel for individual medical advice or urgent support.
          </p>
        </div>
      </div>
    </section>
  );
};