import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronDown,
  Heart,
  Leaf,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { products } from "../../data/mockData";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import type { Product } from "../../types";

type MegaMenuTab = "shop" | "concern" | "routine" | "ingredient";

const navigationItems: Array<{
  label: string;
  target: string;
  megaTab?: MegaMenuTab;
}> = [
  { label: "Shop", target: "shop-section", megaTab: "shop" },
  { label: "Concerns", target: "shop-by-concern", megaTab: "concern" },
  { label: "Routines", target: "shop-by-routine", megaTab: "routine" },
  { label: "Ingredients", target: "shop-by-ingredient", megaTab: "ingredient" },
  { label: "Best sellers", target: "shop-section" },
  { label: "Our story", target: "about-story" },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const Header: React.FC = () => {
  const {
    cartTotalCount,
    wishlist,
    setIsCartOpen,
    searchQuery,
    setSearchQuery,
    setQuickViewProduct,
  } = useApp();

  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [activeMegaTab, setActiveMegaTab] =
    React.useState<MegaMenuTab | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [showSearchResults, setShowSearchResults] = React.useState(false);

  const searchContainerRef = React.useRef<HTMLDivElement>(null);
  const mobileSearchInputRef = React.useRef<HTMLInputElement>(null);
  const searchResultsId = React.useId();

  const filteredProducts = React.useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    if (query.length < 2) return [];

    return products
      .filter((product) =>
        [product.name, product.keyIngredient, product.concernName]
          .filter(Boolean)
          .some((value) => value.toLocaleLowerCase().includes(query)),
      )
      .slice(0, 6);
  }, [searchQuery]);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSearchResults(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setShowSearchResults(false);
      setIsSearchOpen(false);
      setActiveMegaTab(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  React.useEffect(() => {
    if (!isSearchOpen) return;
    const frame = window.requestAnimationFrame(() =>
      mobileSearchInputRef.current?.focus(),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [isSearchOpen]);

  React.useEffect(() => {
    if (searchQuery.trim().length >= 2) setShowSearchResults(true);
    else setShowSearchResults(false);
  }, [searchQuery]);

  const hasSolidHeader =
    isScrolled || Boolean(activeMegaTab) || isSearchOpen || isMobileMenuOpen;

  const closeSearch = () => {
    setIsSearchOpen(false);
    setShowSearchResults(false);
  };

  const handleSearchResultClick = (product: Product) => {
    setQuickViewProduct(product);
    setSearchQuery("");
    closeSearch();
  };

  const scrollToSection = (sectionId: string) => {
    setActiveMegaTab(null);
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname !== "/") return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderSearchResults = (mobile = false) => (
    <AnimatePresence>
      {showSearchResults && (
        <motion.div
          id={mobile ? `${searchResultsId}-mobile` : searchResultsId}
          role="listbox"
          aria-label="Product search results"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 5 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
          className={
            mobile
              ? "mt-3 overflow-hidden border border-[#d9e3df] bg-white shadow-[0_18px_50px_rgba(7,27,24,0.12)]"
              : "absolute right-0 top-[calc(100%+12px)] z-50 w-[370px] overflow-hidden border border-[#d9e3df] bg-white text-[#10201b] shadow-[0_22px_60px_rgba(7,27,24,0.16)]"
          }
        >
          <div className="flex items-center justify-between border-b border-[#e1e9e6] px-4 py-3">
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#71817c]">
              Search results
            </span>
            <span className="text-[10px] font-semibold text-[#23745f]">
              {filteredProducts.length} found
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="px-5 py-8 text-center">
              <Search
                size={22}
                className="mx-auto text-[#a2b0ab]"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-bold text-[#10201b]">
                No matching products
              </p>
              <p className="mt-1 text-xs leading-5 text-[#71817c]">
                Try a product, ingredient or concern name.
              </p>
            </div>
          ) : (
            <div className="max-h-[360px] overflow-y-auto py-1">
              {filteredProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  role="option"
                  aria-selected="false"
                  onClick={() => handleSearchResultClick(product)}
                  className="group grid w-full grid-cols-[54px_1fr_auto] items-center gap-3 px-4 py-3 text-left transition hover:bg-[#f1f7f4] focus-visible:bg-[#f1f7f4] focus-visible:outline-none"
                >
                  <img
                    src={product.primaryImage}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="h-[54px] w-[54px] border border-[#dce6e2] object-cover"
                  />
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-bold text-[#10201b] group-hover:text-[#23745f]">
                      {product.name}
                    </span>
                    <span className="mt-1 block truncate text-[10px] text-[#71817c]">
                      {product.keyIngredient}
                    </span>
                  </span>
                  <span className="text-xs font-bold text-[#10201b]">
                    {formatCurrency(product.sellingPrice)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );

  const iconButtonClass = `relative grid h-10 w-10 place-items-center border transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 ${
    hasSolidHeader
      ? "border-[#dce6e2] text-[#21332d] hover:border-[#b9cec6] hover:bg-[#f1f7f4] hover:text-[#23745f]"
      : "border-white/20 text-white hover:border-white/40 hover:bg-white/10"
  }`;

  return (
    <>
      <header
        id="site-header"
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          hasSolidHeader
            ? "border-[#dce6e2] bg-white/95 shadow-[0_8px_30px_rgba(7,27,24,0.07)] backdrop-blur-xl"
            : "border-white/10 bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:h-[78px] lg:px-12 xl:px-16">
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveMegaTab(null);
                setIsMobileMenuOpen(true);
              }}
              className={`grid h-10 w-10 place-items-center border md:hidden ${
                hasSolidHeader
                  ? "border-[#dce6e2] text-[#10201b]"
                  : "border-white/25 text-white hover:bg-white/10"
              }`}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu size={21} aria-hidden="true" />
            </button>

            <a
              href="/"
              onClick={handleLogoClick}
              aria-label="Soma Wellness home"
              className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
            >
              <span className="grid h-9 w-9 place-items-center bg-[#23745f] text-white transition group-hover:bg-[#195c4b]">
                <Leaf size={18} aria-hidden="true" />
              </span>
              <span
                className={`font-[Manrope] text-lg font-bold tracking-[-0.035em] transition ${
                  hasSolidHeader ? "text-[#10201b]" : "text-white"
                }`}
              >
                Soma <span className="font-medium text-[#4eaa8d]">Wellness</span>
              </span>
            </a>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-center gap-1 xl:flex"
          >
            {navigationItems.map((item) => {
              const isActive = item.megaTab === activeMegaTab;

              return (
                <button
                  key={item.label}
                  type="button"
                  onMouseEnter={() => setActiveMegaTab(item.megaTab ?? null)}
                  onFocus={() => item.megaTab && setActiveMegaTab(item.megaTab)}
                  onClick={() => scrollToSection(item.target)}
                  aria-expanded={item.megaTab ? isActive : undefined}
                  aria-controls={item.megaTab ? `mega-menu-${item.megaTab}` : undefined}
                  className={`relative inline-flex h-full items-center gap-1 px-3 text-[11px] font-bold tracking-[0.02em] transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#23745f]/20 ${
                    hasSolidHeader
                      ? "text-[#40514b] hover:text-[#23745f]"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  {item.label}
                  {item.megaTab && (
                    <ChevronDown
                      size={13}
                      className={`transition-transform ${
                        isActive ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-[#23745f] transition-transform ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div ref={searchContainerRef} className="relative hidden lg:block">
              <div
                className={`flex h-10 w-48 items-center gap-2 border px-3 transition xl:w-56 ${
                  hasSolidHeader
                    ? "border-[#dce6e2] bg-[#f7f9f8] text-[#10201b] focus-within:border-[#23745f] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#23745f]/10"
                    : "border-white/20 bg-black/10 text-white focus-within:border-white/45 focus-within:bg-black/20"
                }`}
              >
                <Search size={15} className="shrink-0 opacity-60" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  onFocus={() => searchQuery.trim().length >= 2 && setShowSearchResults(true)}
                  placeholder="Search products"
                  role="combobox"
                  aria-label="Search products"
                  aria-expanded={showSearchResults}
                  aria-controls={searchResultsId}
                  aria-autocomplete="list"
                  className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-current placeholder:opacity-45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="grid h-6 w-6 shrink-0 place-items-center opacity-55 transition hover:opacity-100"
                    aria-label="Clear search"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
              {renderSearchResults()}
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveMegaTab(null);
                setIsSearchOpen((current) => !current);
              }}
              className={`${iconButtonClass} lg:hidden`}
              aria-label={isSearchOpen ? "Close product search" : "Search products"}
              aria-expanded={isSearchOpen}
            >
              {isSearchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            <a href="/account" className={`${iconButtonClass} hidden sm:grid`} aria-label="My account">
              <User size={18} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("wishlist-section")}
              className={iconButtonClass}
              aria-label={`View wishlist${wishlist.length ? `, ${wishlist.length} items` : ""}`}
            >
              <Heart size={18} aria-hidden="true" />
              {wishlist.length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-[#b74646] px-1 text-[8px] font-bold leading-none text-white ring-2 ring-white">
                  {wishlist.length > 99 ? "99+" : wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className={iconButtonClass}
              aria-label={`Open shopping bag${cartTotalCount ? `, ${cartTotalCount} items` : ""}`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              {cartTotalCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-[#23745f] px-1 text-[8px] font-bold leading-none text-white ring-2 ring-white">
                  {cartTotalCount > 99 ? "99+" : cartTotalCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
              className="overflow-hidden border-t border-[#e1e9e6] bg-white lg:hidden"
            >
              <div className="mx-auto max-w-[1440px] px-5 py-4 sm:px-8">
                <div className="flex h-12 items-center gap-3 border border-[#cbd9d4] bg-[#f7f9f8] px-4 focus-within:border-[#23745f] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#23745f]/10">
                  <Search size={17} className="text-[#71817c]" aria-hidden="true" />
                  <input
                    ref={mobileSearchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search products or ingredients"
                    role="combobox"
                    aria-label="Search products"
                    aria-expanded={showSearchResults}
                    aria-controls={`${searchResultsId}-mobile`}
                    aria-autocomplete="list"
                    className="min-w-0 flex-1 bg-transparent text-sm text-[#10201b] outline-none placeholder:text-[#95a29d]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="grid h-7 w-7 place-items-center text-[#71817c]"
                      aria-label="Clear search"
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  )}
                </div>
                {renderSearchResults(true)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <MegaMenu
          activeTab={activeMegaTab}
          onClose={() => setActiveMegaTab(null)}
        />
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
};