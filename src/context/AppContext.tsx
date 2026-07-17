import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, CartItem } from "../types";

interface AppContextType {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  selectedConcern: string | null;
  setSelectedConcern: (concern: string | null) => void;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toast: { message: string; type: "success" | "info" | "error" } | null;
  showToast: (message: string, type?: "success" | "info" | "error") => void;
  cartSubtotal: number;
  cartTotalCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load initial cart and wishlist from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem("wellness_storefront_cart");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("wellness_storefront_wishlist");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedConcern, setSelectedConcern] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("wellness_storefront_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("wellness_storefront_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Toast auto-dismissal
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
  };

  const addToCart = (product: Product, size: string, quantity = 1) => {
    if (product.isSoldOut) {
      showToast(`"${product.name}" is currently sold out.`, "error");
      return;
    }

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size
      );

      let newCart = [...prev];
      if (existingIdx > -1) {
        const currentQty = newCart[existingIdx].quantity;
        // Limit to reasonable mock stock (e.g., max 5 per item in simple mock checkout)
        if (currentQty + quantity > 5) {
          showToast(`Maximum purchase limit (5 units) reached for ${product.name}.`, "info");
          newCart[existingIdx].quantity = 5;
        } else {
          newCart[existingIdx].quantity += quantity;
          showToast(`Added ${quantity}x "${product.name}" (${size}) to your cart!`, "success");
        }
      } else {
        newCart.push({ product, selectedSize: size, quantity });
        showToast(`Added "${product.name}" (${size}) to your cart!`, "success");
      }
      return newCart;
    });

    // Automatically slide out cart drawer
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => {
      const target = prev.find((item) => item.product.id === productId && item.selectedSize === size);
      if (target) {
        showToast(`Removed "${target.product.name}" from your cart.`, "info");
      }
      return prev.filter((item) => !(item.product.id === productId && item.selectedSize === size));
    });
  };

  const updateCartQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }

    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && item.selectedSize === size) {
          const clampedQty = Math.min(quantity, 5);
          if (clampedQty === 5 && quantity > 5) {
            showToast("Maximum purchase limit is 5 units.", "info");
          }
          return { ...item, quantity: clampedQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    showToast("Cart cleared.", "info");
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast("Removed item from your wishlist.", "info");
        return prev.filter((id) => id !== productId);
      } else {
        showToast("Added item to your wishlist!", "success");
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.sellingPrice * item.quantity, 0);
  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        quickViewProduct,
        setQuickViewProduct,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedConcern,
        setSelectedConcern,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        toast,
        showToast,
        cartSubtotal,
        cartTotalCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
