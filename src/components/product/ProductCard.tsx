import React, { useState } from "react";
import { motion } from "motion/react";
import { Heart, Star, Eye, ShoppingCart, Bell } from "lucide-react";
import { Product } from "../../types";
import { useApp } from "../../context/AppContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct, showToast } = useApp();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Standard");
  const [isHovered, setIsHovered] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.isSoldOut) {
      handleNotifyMe(e);
      return;
    }
    addToCart(product, selectedSize);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleNotifyMe = (e: React.MouseEvent) => {
    e.stopPropagation();
    const email = prompt(`🔔 NOTIFY ME ON RESTOCK\n\nEnter your email to receive an alert when "${product.name}" is restocked:`, "your.email@gmail.com");
    if (email && email.includes("@")) {
      showToast(`We will alert you at ${email} once this therapeutic product is restocked!`, "success");
    } else if (email) {
      showToast("Please enter a valid email address.", "error");
    }
  };

  return (
    <motion.div
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group relative h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setQuickViewProduct(product)}
      role="button"
      tabIndex={0}
      aria-label={`View details of ${product.name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          setQuickViewProduct(product);
        }
      }}
    >
      {/* Media Cover & Hover Swap */}
      <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center">
        {/* Badging */}
        {product.badge && (
          <span className="absolute top-3.5 left-3.5 z-10 bg-emerald-700 text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}

        {/* Sold out badging */}
        {product.isSoldOut && (
          <span className="absolute top-3.5 left-3.5 z-10 bg-red-600 text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
            Out of Stock
          </span>
        )}

        {/* Wishlist toggle */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3.5 right-3.5 z-10 p-2 rounded-full border border-gray-100/30 shadow-md backdrop-blur-md transition-all cursor-pointer ${
            isFavorited ? "bg-red-50 text-red-500" : "bg-white/80 text-gray-500 hover:text-red-500"
          }`}
          aria-label={isFavorited ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart className="w-4 h-4" fill={isFavorited ? "currentColor" : "none"} />
        </button>

        {/* Floating Quick View Eye */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="p-3 bg-white hover:bg-emerald-50 text-gray-700 hover:text-emerald-700 rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer focus:outline-none"
            aria-label={`Quick view of ${product.name}`}
          >
            <Eye className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Dual Images */}
        <img
          src={isHovered && product.alternateImage ? product.alternateImage : product.primaryImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Content Details */}
      <div className="p-4.5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 mb-1.5 text-xs text-gray-500">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-bold text-gray-800">{product.rating}</span>
            <span>({product.reviewCount} verified reviews)</span>
          </div>

          {/* Title & Ingredients */}
          <h3 className="text-xs font-extrabold text-gray-900 group-hover:text-emerald-800 transition-colors line-clamp-1 mb-0.5">
            {product.name}
          </h3>
          <p className="text-[10px] text-emerald-800 font-semibold tracking-wide mb-2 uppercase">
            {product.keyIngredient} • {product.category}
          </p>
          <p className="text-[11px] text-gray-500 leading-normal line-clamp-2 mb-3.5">
            {product.benefitStatement}
          </p>
        </div>

        <div>
          {/* Sizes Pillar */}
          <div className="flex flex-wrap gap-1.5 mb-4" onClick={(e) => e.stopPropagation()}>
            {product.sizes.map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSize(sz)}
                className={`px-2.5 py-1 rounded-md text-[9px] font-bold tracking-wide border cursor-pointer transition-all ${
                  selectedSize === sz
                    ? "bg-emerald-50 border-emerald-600 text-emerald-800"
                    : "bg-white border-gray-200 text-gray-500 hover:border-gray-400 hover:text-gray-700"
                }`}
                aria-label={`Select size ${sz}`}
              >
                {sz}
              </button>
            ))}
          </div>

          {/* Pricing Row */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-extrabold text-gray-950">₹{product.sellingPrice}</span>
              {product.mrp > product.sellingPrice && (
                <>
                  <span className="text-[10px] text-gray-400 line-through">₹{product.mrp}</span>
                  <span className="text-[9px] text-red-600 font-bold bg-red-50 px-1 py-0.5 rounded">
                    {product.discountPercentage}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Quick Action Button */}
            {product.isSoldOut ? (
              <button
                onClick={handleNotifyMe}
                className="p-2 bg-gray-100 hover:bg-emerald-50 text-gray-500 hover:text-emerald-700 rounded-full transition-all cursor-pointer focus:outline-none"
                title="Notify Me on Restock"
                aria-label="Notify Me"
              >
                <Bell className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleAddToCart}
                className="p-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-full transition-all hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
                title="Add to Cart"
                aria-label={`Add ${product.name} to cart`}
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
