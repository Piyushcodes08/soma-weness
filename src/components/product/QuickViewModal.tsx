import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Star, Heart, ShoppingBag, Truck, Info, Check, Plus, Minus, CreditCard, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext";

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
    showToast,
    clearCart,
  } = useApp();

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [deliveryMessage, setDeliveryMessage] = useState("");

  const modalRef = useRef<HTMLDivElement>(null);

  // Set default size when product loads
  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] || "Standard");
      setQuantity(1);
      setPincode("");
      setPincodeStatus("idle");
      setDeliveryMessage("");
    }
  }, [quickViewProduct]);

  // Handle escape close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && quickViewProduct) {
        setQuickViewProduct(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isFavorited = isInWishlist(product.id);
  const savings = product.mrp - product.sellingPrice;

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    setQuickViewProduct(null);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    setQuickViewProduct(null);
    showToast("Starting direct checkout...", "success");
    setTimeout(() => {
      alert(`🎉 DIRECT CHECKOUT COMPLETED SECURELY!\n\nThank you for shopping with us.\nProduct: ${product.name}\nSize: ${selectedSize}\nQuantity: ${quantity}\nTotal Price: ₹${product.sellingPrice * quantity}\nShipping: FREE`);
      clearCart();
    }, 1200);
  };

  const handleCheckDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode.trim() || pincode.length !== 6 || isNaN(Number(pincode))) {
      setPincodeStatus("error");
      setDeliveryMessage("Please enter a valid 6-digit postal code.");
      return;
    }

    setPincodeStatus("loading");
    setTimeout(() => {
      setPincodeStatus("success");
      setDeliveryMessage("✓ Guaranteed delivery in 2-4 working days (Prepaid/Express).");
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black cursor-pointer"
          aria-hidden="true"
        />

        {/* Modal Panel */}
        <motion.div
          ref={modalRef}
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl relative z-50 overflow-hidden flex flex-col md:flex-row focus:outline-none"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick View: ${product.name}`}
        >
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 p-1.5 rounded-full bg-white/80 hover:bg-white text-gray-500 hover:text-gray-900 border border-gray-100 shadow-md cursor-pointer transition-colors focus:outline-none"
            aria-label="Close product view"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Images */}
          <div className="w-full md:w-1/2 bg-gray-50 p-6 flex flex-col justify-center border-r border-gray-100 relative">
            {product.badge && (
              <span className="absolute top-6 left-6 bg-emerald-700 text-white font-bold text-[9px] uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                {product.badge}
              </span>
            )}
            <div className="aspect-square rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 mb-4">
              <img
                src={product.primaryImage}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-102"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-150 bg-white">
                <img
                  src={product.primaryImage}
                  alt="Front perspective"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-150 bg-white">
                <img
                  src={product.alternateImage}
                  alt="Alternate therapeutic application"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Product Information */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto max-h-[85vh] md:max-h-[600px]">
            {/* Header / Badging */}
            <div className="mb-4">
              <p className="text-[10px] text-emerald-800 font-bold tracking-widest uppercase mb-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{product.keyIngredient} • Clinical Formula</span>
              </p>
              <h2 className="text-lg font-bold text-gray-900 font-display leading-tight">
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-1.5 mt-1.5 text-xs">
                <div className="flex text-amber-500">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="font-bold text-gray-800">{product.rating}</span>
                <span className="text-gray-400">|</span>
                <span className="text-emerald-800 font-medium">{product.reviewCount} Verified Buyer Reviews</span>
              </div>
            </div>

            {/* Price section */}
            <div className="bg-emerald-50/40 border border-emerald-100/50 rounded-2xl p-4 mb-5">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-gray-950">₹{product.sellingPrice}</span>
                {product.mrp > product.sellingPrice && (
                  <>
                    <span className="text-xs text-gray-400 line-through">₹{product.mrp}</span>
                    <span className="text-[10px] text-red-600 bg-red-100 font-extrabold px-1.5 py-0.5 rounded-md">
                      {product.discountPercentage}% OFF
                    </span>
                  </>
                )}
              </div>
              {savings > 0 && (
                <p className="text-[10px] text-emerald-700 font-bold mt-1.5">
                  🎉 Net Savings on this routine: ₹{savings} (Instant discount applied)
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-4 text-xs text-gray-600 mb-5 leading-relaxed">
              <p>{product.description}</p>

              {/* Why suitable section (Clinical proof) */}
              <div className="p-3 bg-gray-50 border border-gray-100 rounded-xl">
                <h4 className="font-bold text-gray-900 text-[11px] mb-1 uppercase tracking-wide flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-emerald-700" />
                  Why It Works: The Science
                </h4>
                <p className="text-[10px] text-gray-500 leading-relaxed">
                  {product.whySuitable}
                </p>
              </div>
            </div>

            {/* Sizes & Pack selector */}
            <div className="mb-5">
              <span className="block text-[10px] font-bold text-gray-400 uppercase mb-2">
                Select Volume/Pack Size:
              </span>
              <div className="flex gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                      selectedSize === sz
                        ? "bg-emerald-50 border-emerald-600 text-emerald-800 shadow-sm"
                        : "bg-white border-gray-200 text-gray-500 hover:border-gray-400"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            {!product.isSoldOut && (
              <div className="mb-6 flex items-center gap-4">
                <span className="text-[10px] font-bold text-gray-400 uppercase">Quantity:</span>
                <div className="flex items-center border border-gray-200 rounded-full bg-white px-3 py-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1 text-gray-500 hover:text-emerald-700 cursor-pointer focus:outline-none"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-semibold text-gray-800 select-none min-w-4 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    className="p-1 text-gray-500 hover:text-emerald-700 cursor-pointer focus:outline-none"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2.5 mb-6">
              {product.isSoldOut ? (
                <button
                  onClick={() => {
                    const email = prompt("🔔 Notify Me on Restock:\nYour email:", "your.email@gmail.com");
                    if (email && email.includes("@")) {
                      showToast("We will alert you at " + email + " once this product is restocked!", "success");
                    }
                  }}
                  className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold py-3 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors focus:outline-none"
                >
                  <span>Out of Stock — Notify Me</span>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-600 text-xs font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98 focus:outline-none"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    onClick={handleBuyNow}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-3 px-4 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98 shadow-md hover:shadow-lg focus:outline-none"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Buy It Now</span>
                  </button>
                </div>
              )}

              <button
                onClick={() => {
                  toggleWishlist(product.id);
                }}
                className={`w-full text-xs font-bold py-2 px-4 rounded-full border border-gray-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isFavorited ? "bg-red-50 text-red-500 border-red-200" : "bg-white hover:bg-gray-50 text-gray-600"
                }`}
              >
                <Heart className="w-4.5 h-4.5" fill={isFavorited ? "currentColor" : "none"} />
                <span>{isFavorited ? "In Wishlist" : "Add to Wishlist"}</span>
              </button>
            </div>

            {/* Pincode checker */}
            <div className="border-t border-gray-100 pt-5 mt-auto">
              <span className="block text-[10px] font-bold text-gray-400 uppercase mb-2">
                Estimate Shipping Timeline:
              </span>
              <form onSubmit={handleCheckDelivery} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode..."
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-emerald-600 flex-1 placeholder:text-gray-300"
                />
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer focus:outline-none"
                >
                  Check
                </button>
              </form>
              {pincodeStatus === "loading" && (
                <p className="text-[10px] text-gray-400 mt-2 animate-pulse">Checking pincode routing table...</p>
              )}
              {pincodeStatus === "success" && (
                <p className="text-[10px] text-emerald-700 font-semibold mt-2">{deliveryMessage}</p>
              )}
              {pincodeStatus === "error" && (
                <p className="text-[10px] text-red-600 font-semibold mt-2">{deliveryMessage}</p>
              )}
            </div>

            {/* Features bullet list */}
            <div className="border-t border-gray-100 pt-5 mt-5">
              <span className="block text-[10px] font-bold text-gray-400 uppercase mb-2.5">
                Formula Guarantees & Guidelines:
              </span>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500 font-semibold">
                {product.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
