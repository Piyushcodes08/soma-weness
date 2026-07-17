import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { useApp } from "../../context/AppContext";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartTotalCount,
    showToast,
    clearCart,
  } = useApp();

  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on ESC keypress
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Focus trapping when open
  useEffect(() => {
    if (isCartOpen && drawerRef.current) {
      const focusableElements = drawerRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex="0"]'
      );
      if (focusableElements.length > 0) {
        (focusableElements[0] as HTMLElement).focus();
      }
    }
  }, [isCartOpen]);

  const FREE_SHIPPING_THRESHOLD = 999;
  const remainingForFreeShipping = FREE_SHIPPING_THRESHOLD - cartSubtotal;
  const progressPercentage = Math.min((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);

  const handleCheckout = () => {
    showToast("Starting secure checkout... Redirecting to secure portal.", "success");
    setTimeout(() => {
      alert(`🎉 ORDER CONFIGURED SECURELY!\n\nThank you for shopping with us.\nSubtotal: ₹${cartSubtotal}\nItems count: ${cartTotalCount}\nShipping: ${cartSubtotal >= FREE_SHIPPING_THRESHOLD ? "FREE" : "₹99"}\n\nYour order has been mocked successfully!`);
      clearCart();
      setIsCartOpen(false);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
            aria-hidden="true"
          />

          {/* Drawer Container */}
          <motion.div
            ref={drawerRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col focus:outline-none"
            role="dialog"
            aria-modal="true"
            aria-label="Your Shopping Cart"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-emerald-700" />
                <h2 className="text-lg font-semibold text-gray-900 font-display">
                  Your Cart ({cartTotalCount})
                </h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 cursor-pointer transition-colors focus:outline-2 focus:outline-emerald-500"
                aria-label="Close cart drawer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Free Shipping Tracker */}
            {cart.length > 0 && (
              <div className="p-4 bg-emerald-50/50 border-b border-emerald-100/50">
                <div className="text-xs text-emerald-800 font-medium mb-1.5">
                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Add <span className="font-bold">₹{remainingForFreeShipping}</span> more to unlock <span className="font-bold">FREE Shipping</span>!
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 font-bold text-emerald-700">
                      🎉 Congratulations! You have unlocked FREE Shipping!
                    </span>
                  )}
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4 animate-pulse">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="text-md font-semibold text-gray-800 mb-1">Your cart is empty</h3>
                  <p className="text-xs text-gray-500 max-w-[240px] mb-6">
                    Explore our clinical solutions to build your wellness routine.
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-all active:scale-95 cursor-pointer focus:outline-2 focus:outline-emerald-400"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100 relative group"
                  >
                    {/* Image */}
                    <div className="w-20 h-20 bg-white rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                      <img
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-gray-900 truncate pr-6">
                        {item.product.name}
                      </h4>
                      <p className="text-[10px] text-emerald-700 font-medium mb-1.5">
                        {item.product.keyIngredient} • Size: {item.selectedSize}
                      </p>

                      <div className="flex items-center justify-between">
                        {/* Price */}
                        <div className="text-xs font-bold text-gray-900">
                          ₹{item.product.sellingPrice}
                          {item.product.mrp > item.product.sellingPrice && (
                            <span className="text-[10px] text-gray-400 line-through font-normal ml-1.5">
                              ₹{item.product.mrp}
                            </span>
                          )}
                        </div>

                        {/* Quantity controls */}
                        <div className="flex items-center border border-gray-200 rounded-full bg-white px-2 py-0.5">
                          <button
                            onClick={() =>
                              updateCartQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.quantity - 1
                              )
                            }
                            className="p-1 text-gray-500 hover:text-emerald-700 cursor-pointer focus:outline-none"
                            aria-label={`Decrease quantity of ${item.product.name}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-semibold text-gray-800 select-none">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateCartQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.quantity + 1
                              )
                            }
                            className="p-1 text-gray-500 hover:text-emerald-700 cursor-pointer focus:outline-none"
                            aria-label={`Increase quantity of ${item.product.name}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                      className="absolute top-3 right-3 p-1 text-gray-400 hover:text-red-500 rounded-full transition-colors cursor-pointer focus:outline-none"
                      aria-label={`Remove ${item.product.name} ${item.selectedSize} from cart`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-100 bg-gray-50">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-800">₹{cartSubtotal}</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Estimated Shipping</span>
                    {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? (
                      <span className="text-emerald-600 font-semibold">FREE</span>
                    ) : (
                      <span className="font-semibold text-gray-800">₹99</span>
                    )}
                  </div>
                  <div className="border-t border-gray-200/80 my-2 pt-2 flex justify-between text-sm font-bold text-gray-950">
                    <span>Order Total</span>
                    <span>₹{cartSubtotal >= FREE_SHIPPING_THRESHOLD ? cartSubtotal : cartSubtotal + 99}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-4 rounded-full font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98 shadow-md hover:shadow-lg focus:outline-2 focus:outline-emerald-500"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-1 text-[10px] text-gray-400 mt-3.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Secure & Verified Payment via Official Channels Only</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
