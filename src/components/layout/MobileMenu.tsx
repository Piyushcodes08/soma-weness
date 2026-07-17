import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronDown, ChevronUp, ArrowRight, ShieldCheck, Heart, User, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { setSelectedCategory, setSelectedConcern, showToast } = useApp();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleLinkClick = (type: "category" | "concern" | "routine" | "ingredient", id: string) => {
    if (type === "category") {
      setSelectedCategory(id);
      setSelectedConcern(null);
    } else if (type === "concern") {
      setSelectedConcern(id);
      setSelectedCategory(null);
    } else {
      setSelectedCategory(null);
      setSelectedConcern(null);
    }
    onClose();

    // Scroll to section
    const target = document.getElementById("shop-section") || document.getElementById("solution-finder");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const categories = [
    { name: "Pain Relief", id: "pain-relief" },
    { name: "Sleep Routine", id: "sleep-routine" },
    { name: "Muscle Care", id: "muscle-care" },
    { name: "Skin Health", id: "skin-health" },
    { name: "Nasal Comfort", id: "nasal-comfort" },
    { name: "Body Care", id: "body-care" },
  ];

  const concerns = [
    { name: "Pain & Body Discomfort", id: "pain-stiffness" },
    { name: "Sleep & Relaxation", id: "better-sleep" },
    { name: "Muscle Fatigue", id: "muscle-fatigue" },
    { name: "Nasal & Head Comfort", id: "nasal-head" },
    { name: "Dryness & Skin Health", id: "dry-sensitive-skin" },
    { name: "Daily Recovery", id: "daily-recovery" },
  ];

  const routines = [
    { name: "Morning Wellness", id: "morning-wellness" },
    { name: "Workday Comfort", id: "workday-comfort" },
    { name: "Post-Workout Recovery", id: "post-workout" },
    { name: "Evening Relaxation", id: "evening-relaxation" },
    { name: "Better Sleep Routine", id: "better-sleep-routine" },
    { name: "Travel Essentials", id: "travel-essentials" },
  ];

  const ingredients = [
    { name: "Magnesium", id: "magnesium" },
    { name: "Epsom Salt", id: "epsom-salt" },
    { name: "Lavender", id: "lavender" },
    { name: "Eucalyptus", id: "eucalyptus" },
    { name: "Peppermint", id: "peppermint" },
    { name: "Colloidal Oats", id: "colloidal-oat" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer md:hidden"
            aria-hidden="true"
          />

          {/* Menu Drawer */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed left-0 top-0 bottom-0 w-full max-w-xs bg-white shadow-2xl z-50 flex flex-col md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-800 font-display flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Soma Wellness</span>
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 cursor-pointer focus:outline-none"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links and Collapsible groups */}
            <div className="flex-1 overflow-y-auto p-4 space-y-1.5">
              {/* Collapsible: Shop by Category */}
              <div>
                <button
                  onClick={() => toggleSection("shop")}
                  className="w-full flex items-center justify-between text-left px-3 py-3 rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer min-h-[44px]"
                >
                  <span>Shop Category</span>
                  {expandedSection === "shop" ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>
                {expandedSection === "shop" && (
                  <div className="pl-6 pr-3 py-1 space-y-1 bg-gray-50/50 rounded-lg mt-1">
                    {categories.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => handleLinkClick("category", c.id)}
                        className="w-full text-left py-2.5 text-xs font-medium text-gray-600 hover:text-emerald-700 min-h-[44px]"
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Collapsible: Shop by Concern */}
              <div>
                <button
                  onClick={() => toggleSection("concern")}
                  className="w-full flex items-center justify-between text-left px-3 py-3 rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer min-h-[44px]"
                >
                  <span>Shop by Concern</span>
                  {expandedSection === "concern" ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>
                {expandedSection === "concern" && (
                  <div className="pl-6 pr-3 py-1 space-y-1 bg-gray-50/50 rounded-lg mt-1">
                    {concerns.map((con) => (
                      <button
                        key={con.id}
                        onClick={() => handleLinkClick("concern", con.id)}
                        className="w-full text-left py-2.5 text-xs font-medium text-gray-600 hover:text-emerald-700 min-h-[44px]"
                      >
                        {con.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Collapsible: Shop by Routine */}
              <div>
                <button
                  onClick={() => toggleSection("routine")}
                  className="w-full flex items-center justify-between text-left px-3 py-3 rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer min-h-[44px]"
                >
                  <span>Curated Routines</span>
                  {expandedSection === "routine" ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>
                {expandedSection === "routine" && (
                  <div className="pl-6 pr-3 py-1 space-y-1 bg-gray-50/50 rounded-lg mt-1">
                    {routines.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => handleLinkClick("routine", r.id)}
                        className="w-full text-left py-2.5 text-xs font-medium text-gray-600 hover:text-emerald-700 min-h-[44px]"
                      >
                        {r.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Collapsible: Shop by Ingredient */}
              <div>
                <button
                  onClick={() => toggleSection("ingredient")}
                  className="w-full flex items-center justify-between text-left px-3 py-3 rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50 cursor-pointer min-h-[44px]"
                >
                  <span>Active Ingredients</span>
                  {expandedSection === "ingredient" ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>
                {expandedSection === "ingredient" && (
                  <div className="pl-6 pr-3 py-1 space-y-1 bg-gray-50/50 rounded-lg mt-1">
                    {ingredients.map((ing) => (
                      <button
                        key={ing.id}
                        onClick={() => handleLinkClick("ingredient", ing.id)}
                        className="w-full text-left py-2.5 text-xs font-medium text-gray-600 hover:text-emerald-700 min-h-[44px]"
                      >
                        {ing.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="border-t border-gray-100 my-4" />

              <a
                href="#how-to-use"
                onClick={onClose}
                className="block px-3 py-3 rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50 min-h-[44px]"
              >
                Usage Instructions
              </a>
              <a
                href="#expert-articles"
                onClick={onClose}
                className="block px-3 py-3 rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50 min-h-[44px]"
              >
                Expert Guidance
              </a>
              <a
                href="#about-story"
                onClick={onClose}
                className="block px-3 py-3 rounded-lg text-sm font-semibold text-gray-800 hover:bg-gray-50 min-h-[44px]"
              >
                Our Philosophy
              </a>
            </div>

            {/* Bottom Panel */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-3.5">
              <button
                onClick={() => {
                  onClose();
                  showToast("Account system is currently local. Login mocked successfully!", "info");
                }}
                className="w-full flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 rounded-full font-bold text-xs min-h-[44px] cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>My Profile (Mocked)</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[9px] text-gray-400 font-medium text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Secure Payments via Verified Channels Only</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
