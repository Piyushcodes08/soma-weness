import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { products } from "../../data/mockData";

type MegaMenuTab = "shop" | "concern" | "routine" | "ingredient";
type MenuItemType = "category" | "concern" | "routine" | "ingredient";

interface MegaMenuProps {
  activeTab: MegaMenuTab | null;
  onClose: () => void;
}

type MenuItem = {
  id: string;
  name: string;
  description: string;
};

type MenuGroup = {
  eyebrow: string;
  title: string;
  description: string;
  type: MenuItemType;
  viewAllLabel: string;
  viewAllTarget: string;
  items: MenuItem[];
};

const menuGroups: Record<MegaMenuTab, MenuGroup> = {
  shop: {
    eyebrow: "Product collections",
    title: "Shop by category",
    description: "Explore focused personal-care products for everyday routines.",
    type: "category",
    viewAllLabel: "View all products",
    viewAllTarget: "shop-section",
    items: [
      { id: "pain-relief", name: "Pain relief", description: "Topical comfort for everyday aches and stiffness." },
      { id: "sleep-routine", name: "Sleep routine", description: "Calming products for your evening wind-down." },
      { id: "muscle-care", name: "Muscle care", description: "Post-activity support for tired muscles." },
      { id: "skin-health", name: "Skin health", description: "Gentle hydration and barrier-supporting care." },
      { id: "nasal-comfort", name: "Nasal comfort", description: "Refreshing aromatic products for seasonal use." },
      { id: "body-care", name: "Body care", description: "Cleansers, oils and daily personal-care essentials." },
    ],
  },
  concern: {
    eyebrow: "Guided discovery",
    title: "Shop by concern",
    description: "Start with what you are experiencing and review relevant options.",
    type: "concern",
    viewAllLabel: "Open solution finder",
    viewAllTarget: "solution-finder",
    items: [
      { id: "pain-stiffness", name: "Pain & stiffness", description: "Everyday muscle tension and joint stiffness." },
      { id: "better-sleep", name: "Sleep & relaxation", description: "Support for a calmer pre-sleep routine." },
      { id: "muscle-fatigue", name: "Muscle fatigue", description: "Post-workout soreness and tired muscles." },
      { id: "nasal-head", name: "Nasal comfort", description: "Refreshing care for seasonal stuffiness." },
      { id: "dry-sensitive-skin", name: "Dry, sensitive skin", description: "Gentle care for dryness and discomfort." },
      { id: "daily-recovery", name: "Daily recovery", description: "Simple support for an active lifestyle." },
    ],
  },
  routine: {
    eyebrow: "Daily rituals",
    title: "Shop by routine",
    description: "Find products organised around practical moments in your day.",
    type: "routine",
    viewAllLabel: "Explore all routines",
    viewAllTarget: "shop-by-routine",
    items: [
      { id: "morning-wellness", name: "Morning wellness", description: "A considered start for an active day." },
      { id: "workday-comfort", name: "Workday comfort", description: "Desk-friendly care for everyday tension." },
      { id: "post-workout", name: "Post-workout recovery", description: "A reset after training or activity." },
      { id: "evening-relaxation", name: "Evening relaxation", description: "Unwind gradually after a busy day." },
      { id: "better-sleep-routine", name: "Better sleep routine", description: "Prepare the body and senses for rest." },
      { id: "travel-essentials", name: "Travel essentials", description: "Compact comfort for journeys and commutes." },
    ],
  },
  ingredient: {
    eyebrow: "Ingredient directory",
    title: "Shop by ingredient",
    description: "Learn what is inside and discover products that feature it.",
    type: "ingredient",
    viewAllLabel: "Browse ingredient guide",
    viewAllTarget: "shop-by-ingredient",
    items: [
      { id: "magnesium", name: "Magnesium", description: "A mineral used across bath and topical routines." },
      { id: "epsom-salt", name: "Epsom salt", description: "Magnesium sulphate for warm soaking rituals." },
      { id: "lavender", name: "Lavender", description: "A familiar aromatic for evening routines." },
      { id: "eucalyptus", name: "Eucalyptus", description: "A fresh botanical aroma for personal care." },
      { id: "peppermint", name: "Peppermint", description: "A cooling aromatic used in topical products." },
      { id: "colloidal-oat", name: "Colloidal oats", description: "A gentle ingredient for dry-feeling skin." },
    ],
  },
};

export const MegaMenu: React.FC<MegaMenuProps> = ({ activeTab, onClose }) => {
  const { setSelectedCategory, setSelectedConcern, setQuickViewProduct } = useApp();
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (!activeTab) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  const currentGroup = menuGroups[activeTab];
  const spotlightProduct = products.find((product) => !product.isSoldOut) ?? products[0];

  const scrollToSection = (id: string) => {
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handleItemClick = (type: MenuItemType, id: string) => {
    if (type === "category") {
      setSelectedCategory(id);
      setSelectedConcern(null);
      onClose();
      scrollToSection("shop-section");
      return;
    }

    if (type === "concern") {
      setSelectedConcern(id);
      setSelectedCategory(null);
      onClose();
      scrollToSection("shop-section");
      return;
    }

    setSelectedCategory(null);
    setSelectedConcern(null);
    onClose();
    scrollToSection(type === "routine" ? "shop-by-routine" : "shop-by-ingredient");
  };

  const handleViewAll = () => {
    setSelectedCategory(null);
    setSelectedConcern(null);
    onClose();
    scrollToSection(currentGroup.viewAllTarget);
  };

  return (
    <motion.div
      id={`mega-menu-${activeTab}`}
      role="region"
      aria-label={`${currentGroup.title} menu`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.24,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseLeave={onClose}
      className="absolute left-0 right-0 top-full z-40 hidden overflow-hidden border-t border-[#dce6e2] bg-white shadow-[0_30px_80px_rgba(7,27,24,0.14)] md:block"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-[minmax(0,1fr)_310px] gap-10 px-8 py-9 lg:px-12 xl:px-16">
        <div>
          <div className="mb-7 flex items-end justify-between gap-8 border-b border-[#e1e9e6] pb-5">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#23745f]">
                {currentGroup.eyebrow}
              </p>
              <h2 className="mt-2 font-[Manrope] text-2xl font-bold tracking-[-0.04em] text-[#10201b]">
                {currentGroup.title}
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-5 text-[#71817c]">
                {currentGroup.description}
              </p>
            </div>
            <button
              type="button"
              onClick={handleViewAll}
              className="group mb-1 inline-flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#23745f] transition hover:text-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/15"
            >
              {currentGroup.viewAllLabel}
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <nav aria-label={currentGroup.title}>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-2 lg:grid-cols-3">
              {currentGroup.items.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleItemClick(currentGroup.type, item.id)}
                    className="group grid min-h-[86px] w-full grid-cols-[28px_1fr_auto] items-start gap-3 border border-transparent px-3 py-3 text-left transition hover:border-[#d3e1dc] hover:bg-[#f3f8f6] focus-visible:border-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/10"
                  >
                    <span className="pt-0.5 font-[Manrope] text-[10px] font-bold text-[#9aa8a3]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-[#10201b] transition group-hover:text-[#23745f]">
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[10px] leading-[1.65] text-[#71817c]">
                        {item.description}
                      </span>
                    </span>
                    <ChevronRight
                      size={14}
                      className="mt-0.5 text-[#a3b0ab] transition group-hover:translate-x-0.5 group-hover:text-[#23745f]"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {spotlightProduct && (
          <aside className="border-l border-[#dce6e2] pl-8" aria-label="Product spotlight">
            <button
              type="button"
              onClick={() => {
                setQuickViewProduct(spotlightProduct);
                onClose();
              }}
              className="group flex h-full w-full flex-col bg-[#10201b] p-4 text-left text-white transition hover:bg-[#143027] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#e9f0ed]">
                <img
                  src={spotlightProduct.primaryImage}
                  alt={spotlightProduct.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 border border-white/20 bg-[#071b18]/80 px-2.5 py-1.5 text-[8px] font-bold uppercase tracking-[0.15em] backdrop-blur-md">
                  <Sparkles size={10} aria-hidden="true" />
                  Product spotlight
                </span>
              </div>

              <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#8fd4bd]">
                  Editor's selection
                </p>
                <h3 className="mt-2 font-[Manrope] text-lg font-bold leading-snug tracking-[-0.025em]">
                  {spotlightProduct.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-white/55">
                  {spotlightProduct.benefitStatement || spotlightProduct.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9bd8c3]">
                  Review product
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </aside>
        )}
      </div>
    </motion.div>
  );
};