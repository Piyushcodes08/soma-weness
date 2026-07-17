import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ShieldCheck, ShoppingBag, Heart, Info, CheckCircle, Bell } from "lucide-react";
import { AppProvider, useApp } from "./context/AppContext";

// Layout components
import { Header } from "./components/layout/Header";
import { CartDrawer } from "./components/layout/CartDrawer";
import { Footer } from "./components/layout/Footer";

// Shared modals
import { QuickViewModal } from "./components/product/QuickViewModal";

// Homepage sections
import { HeroSection } from "./sections/HeroSection";
import { CategorySection } from "./sections/CategorySection";
import { FeaturedProductsSection } from "./sections/FeaturedProductsSection";
import { SolutionFinderSection } from "./sections/SolutionFinderSection";
import { RoutineSection } from "./sections/RoutineSection";
import { SeasonalProductSection } from "./sections/SeasonalProductSection";
import { ConcernSection } from "./sections/ConcernSection";
import { IngredientSection } from "./sections/IngredientSection";
import { BrandPhilosophySection } from "./sections/BrandPhilosophySection";
import { CredibilitySection } from "./sections/CredibilitySection";
import { CustomerStoriesSection } from "./sections/CustomerStoriesSection";
import { HowToUseSection } from "./sections/HowToUseSection";
import { ExpertContentSection } from "./sections/ExpertContentSection";
import { BundlesSection } from "./sections/BundlesSection";
import { MarketplacesSection } from "./sections/MarketplacesSection";
import { PressSection } from "./sections/PressSection";
import { WishlistSection } from "./sections/WishlistSection";
import { CommunitySection } from "./sections/CommunitySection";
import { NewsletterSection } from "./sections/NewsletterSection";
import { FraudNoticeSection } from "./sections/FraudNoticeSection";

const StorefrontLayout: React.FC = () => {
  const { toast } = useApp();

  return (
    <div id="storefront-app" className="min-h-screen bg-[#F8FAF8] text-gray-950 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900 scroll-smooth antialiased">
      {/* 1. Site Header & Menus */}
      <Header />

      {/* Content wrapper with top margin offset for fixed header */}
      <main className="flex-1">
        {/* 3. Hero Carousel Banner */}
        <HeroSection />

        {/* 4. Shop Curated Categories */}
        <CategorySection />

        {/* 5. Best Sellers & New launches */}
        <FeaturedProductsSection />

        {/* 6. Dynamic Solution Finder */}
        <SolutionFinderSection />

        {/* 7. Curated Circadian Routines */}
        <RoutineSection />

        {/* 8. Spotlight Seasonal Release */}
        <SeasonalProductSection />

        {/* 9. Shop by Physical Concern */}
        <ConcernSection />

        {/* 10. Shop by Active Botanicals */}
        <IngredientSection />

        {/* 11. Brand Philosophy & Vision */}
        <BrandPhilosophySection />

        {/* 12. Trust Certifications bar */}
        <CredibilitySection />

        {/* 13. Customer Reviews UGC testimonials */}
        <CustomerStoriesSection />

        {/* 14. Usage Instructions step cards */}
        <HowToUseSection />

        {/* 15. Behind the Routine science blogs */}
        <ExpertContentSection />

        {/* 16. Curated Value Bundles */}
        <BundlesSection />

        {/* 17. Multichannel Partner Stores */}
        <MarketplacesSection />

        {/* 18. National Press Coverage */}
        <PressSection />

        {/* 19. Wishlist selections */}
        <WishlistSection />

        {/* 20. Instagram social community */}
        <CommunitySection />

        {/* 21. Contact capture & WhatsApp opt-in */}
        <NewsletterSection />

        {/* 22. Security compliance protective notice */}
        <FraudNoticeSection />
      </main>

      {/* 23. Complete Footer directories */}
      <Footer />

      {/* Overlay Drawer: Shopping Cart */}
      <CartDrawer />

      {/* Overlay Modal: Product Quick View */}
      <QuickViewModal />

      {/* Global Interactive Float-Alert banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white rounded-2xl px-5 py-4 shadow-2xl border border-gray-800 flex items-center gap-3.5 max-w-sm"
          >
            <div className={`p-1.5 rounded-full ${
              toast.type === "success"
                ? "bg-emerald-500/10 text-emerald-400"
                : toast.type === "error"
                  ? "bg-red-500/10 text-red-400"
                  : "bg-blue-500/10 text-blue-400"
            }`}>
              {toast.type === "success" ? (
                <CheckCircle className="w-5 h-5" />
              ) : toast.type === "error" ? (
                <Info className="w-5 h-5" />
              ) : (
                <Bell className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold leading-relaxed">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <StorefrontLayout />
    </AppProvider>
  );
}
