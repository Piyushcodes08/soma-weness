import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  LoaderCircle,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { products } from "../data/mockData";
import { useApp } from "../context/AppContext";

type DeliveryStatus =
  | "idle"
  | "loading"
  | "success"
  | "unavailable"
  | "error";

type DeliveryResponse = {
  available: boolean;
  message?: string;
  estimatedDelivery?: string;
  codAvailable?: boolean;
};

const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const SeasonalProductSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    setQuickViewProduct,
    setIsCartOpen,
    showToast,
  } = useApp();

  const product =
    products.find((item) => item.id === "mag-sleep-lotion") ??
    products[1] ??
    products[0];

  const galleryImages = React.useMemo(
    () =>
      product
        ? Array.from(
            new Set(
              [product.primaryImage, product.alternateImage].filter(
                (image): image is string => Boolean(image),
              ),
            ),
          )
        : [],
    [product],
  );

  const [activeImage, setActiveImage] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState(
    () => product?.sizes?.[0] || "Standard",
  );
  const [quantity, setQuantity] = React.useState(1);
  const [pincode, setPincode] = React.useState("");
  const [pincodeStatus, setPincodeStatus] =
    React.useState<DeliveryStatus>("idle");
  const [deliveryMessage, setDeliveryMessage] =
    React.useState("");

  React.useEffect(() => {
    if (product?.sizes?.length) {
      setSelectedSize(product.sizes[0]);
    }

    setActiveImage(0);
  }, [product]);

  if (!product) {
    return (
      <section className="bg-[#f3f7f5] px-5 py-20">
        <div className="mx-auto max-w-[1440px] border border-[#d7e2de] bg-white px-6 py-16 text-center">
          <ShoppingBag
            size={34}
            className="mx-auto text-[#8ca198]"
            aria-hidden="true"
          />
          <h2 className="mt-5 font-[Manrope] text-2xl font-bold text-[#10201b]">
            Featured product unavailable
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
            A seasonal product has not been configured in the current
            product data.
          </p>
        </div>
      </section>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const savings = Math.max(product.mrp - product.sellingPrice, 0);
  const rating = Math.min(5, Math.max(0, product.rating ?? 0));
  const normalizedRating = Math.round(rating);
  const activeImageSource =
    galleryImages[activeImage] ?? product.primaryImage;

  const handleAddToCart = () => {
    if (product.isSoldOut) {
      showToast(`${product.name} is currently sold out.`, "error");
      return;
    }

    addToCart(product, selectedSize, quantity);
    showToast(`${product.name} added to your shopping bag.`, "success");
  };

  const handleBuyNow = () => {
    if (product.isSoldOut) {
      showToast(`${product.name} is currently sold out.`, "error");
      return;
    }

    addToCart(product, selectedSize, quantity);
    setIsCartOpen(true);
    showToast(
      "Product added to your bag. Continue through the secure checkout flow to complete your purchase.",
      "success",
    );
  };

  const handlePincodeChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setPincode(event.target.value.replace(/\D/g, "").slice(0, 6));
    setPincodeStatus("idle");
    setDeliveryMessage("");
  };

  const handleCheckDelivery = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!PINCODE_PATTERN.test(pincode)) {
      setPincodeStatus("error");
      setDeliveryMessage("Enter a valid 6-digit Indian pincode.");
      return;
    }

    setPincodeStatus("loading");
    setDeliveryMessage("");

    try {
      const response = await fetch(
        `/api/delivery/check?pincode=${encodeURIComponent(
          pincode,
        )}&productId=${encodeURIComponent(String(product.id))}`,
        {
          method: "GET",
          headers: { Accept: "application/json" },
        },
      );

      const data: DeliveryResponse | null = await response
        .json()
        .catch(() => null);

      if (!response.ok || !data) {
        throw new Error(
          data?.message || "Delivery availability could not be checked.",
        );
      }

      if (!data.available) {
        setPincodeStatus("unavailable");
        setDeliveryMessage(
          data.message ||
            "Delivery is not currently available for this pincode.",
        );
        return;
      }

      const deliveryParts = [
        data.estimatedDelivery
          ? `Estimated delivery: ${data.estimatedDelivery}`
          : data.message || "Delivery is available.",
        data.codAvailable === true ? "COD available." : null,
      ].filter(Boolean);

      setPincodeStatus("success");
      setDeliveryMessage(deliveryParts.join(" "));
    } catch (error) {
      setPincodeStatus("error");
      setDeliveryMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section
      id="featured-seasonal"
      aria-labelledby="seasonal-product-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[460px] w-[460px] rounded-full bg-[#23745f]/10 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-52 right-0 h-[500px] w-[500px] rounded-full bg-[#e8ff70]/10 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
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
              <Sparkles size={15} aria-hidden="true" />
              Seasonal spotlight
            </div>
            <h2
              id="seasonal-product-heading"
              className="font-[Manrope] text-4xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-5xl lg:text-6xl"
            >
              A considered addition
              <span className="block text-[#23745f]">
                to your evening routine.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#63736d] md:text-right">
            Explore a selected personal-care product, review its available
            options and check delivery before adding it to your routine.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid overflow-hidden border border-[#d6e2dd] bg-white shadow-[0_26px_80px_rgba(7,27,24,0.10)] lg:grid-cols-2"
        >
          <div className="border-b border-[#d6e2dd] bg-[#e9f0ed] p-5 sm:p-8 lg:border-b-0 lg:border-r lg:p-10 xl:p-12">
            <div className="relative aspect-square overflow-hidden border border-[#d4e0db] bg-white">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageSource}
                  src={activeImageSource}
                  alt={`${product.name} product view ${activeImage + 1}`}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, scale: 1.015 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <span className="absolute left-5 top-5 border border-white/25 bg-[#071b18]/80 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                Featured product
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={
                  isFavorited
                    ? `Remove ${product.name} from wishlist`
                    : `Add ${product.name} to wishlist`
                }
                aria-pressed={isFavorited}
                className={`absolute right-5 top-5 grid h-11 w-11 place-items-center border backdrop-blur-md transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 ${
                  isFavorited
                    ? "border-[#23745f] bg-[#23745f] text-white"
                    : "border-white/40 bg-white/85 text-[#10201b] hover:bg-white"
                }`}
              >
                <Heart
                  size={18}
                  fill={isFavorited ? "currentColor" : "none"}
                  aria-hidden="true"
                />
              </button>
            </div>

            {galleryImages.length > 1 && (
              <div
                className="mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                aria-label="Choose product image"
              >
                {galleryImages.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show product image ${index + 1}`}
                    aria-pressed={activeImage === index}
                    className={`relative h-20 w-20 shrink-0 overflow-hidden border bg-white transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 sm:h-24 sm:w-24 ${
                      activeImage === index
                        ? "border-[#23745f]"
                        : "border-[#c9d7d2] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {activeImage === index && (
                      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[#23745f]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10 xl:p-14">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex gap-1 text-[#d5a72d]"
                aria-label={`${rating.toFixed(1)} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={15}
                    fill={index < normalizedRating ? "currentColor" : "none"}
                    className={
                      index < normalizedRating ? "" : "text-[#cbd5d1]"
                    }
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-[#10201b]">
                {rating.toFixed(1)}
              </span>
              <span className="h-4 w-px bg-[#ccd8d3]" />
              <span className="text-sm text-[#71817c]">
                {product.reviewCount} reviews
              </span>
            </div>

            <h3 className="mt-6 font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.045em] text-[#10201b] sm:text-4xl lg:text-5xl">
              {product.name}
            </h3>
            <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-[#23745f]">
              {product.keyIngredient}
            </p>
            <p className="mt-5 line-clamp-4 text-sm leading-7 text-[#63736d] sm:text-base">
              {product.description}
            </p>

            <div className="mt-7 border-y border-[#dce6e2] py-6">
              <div className="flex flex-wrap items-end gap-3">
                <span className="font-[Manrope] text-4xl font-bold tracking-[-0.04em] text-[#10201b]">
                  {formatCurrency(product.sellingPrice)}
                </span>
                {product.mrp > product.sellingPrice && (
                  <span className="mb-1 text-lg text-[#8a9893] line-through">
                    {formatCurrency(product.mrp)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="mb-1 border border-[#caddd5] bg-[#eff7f4] px-2.5 py-1 text-xs font-bold uppercase tracking-[0.08em] text-[#23745f]">
                    Save {product.discountPercentage}%
                  </span>
                )}
              </div>
              {savings > 0 && (
                <p className="mt-2 text-xs font-semibold text-[#23745f]">
                  You save {formatCurrency(savings)} at the current listed
                  price.
                </p>
              )}
              <p className="mt-2 text-xs text-[#81908a]">
                Inclusive of applicable taxes
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#71817c]">
                  Select size
                </p>
                <div className="flex flex-wrap gap-2">
                  {(product.sizes?.length ? product.sizes : ["Standard"]).map(
                    (size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={selectedSize === size}
                        className={`min-h-10 border px-4 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 ${
                          selectedSize === size
                            ? "border-[#23745f] bg-[#23745f] text-white"
                            : "border-[#c8d6d1] bg-white text-[#63736d] hover:border-[#23745f] hover:text-[#23745f]"
                        }`}
                      >
                        {size}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#71817c]">
                  Quantity
                </p>
                <div className="inline-flex h-10 items-center border border-[#c8d6d1] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    disabled={quantity === 1}
                    aria-label="Decrease quantity"
                    className="grid h-full w-10 place-items-center text-[#63736d] transition hover:bg-[#eff7f4] hover:text-[#23745f] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus size={14} aria-hidden="true" />
                  </button>
                  <span className="grid h-full min-w-10 place-items-center border-x border-[#dce6e2] text-sm font-bold text-[#10201b]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.min(5, current + 1))}
                    disabled={quantity === 5}
                    aria-label="Increase quantity"
                    className="grid h-full w-10 place-items-center text-[#63736d] transition hover:bg-[#eff7f4] hover:text-[#23745f] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Plus size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-7 border border-[#d9e4df] bg-[#f4f8f6] p-5">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-[#10201b]">
                    <MapPin
                      size={17}
                      className="text-[#23745f]"
                      aria-hidden="true"
                    />
                    Check delivery availability
                  </h4>
                  <p className="mt-1 text-xs text-[#71817c]">
                    Enter your pincode for the current logistics estimate.
                  </p>
                </div>
                <Truck
                  size={20}
                  className="hidden shrink-0 text-[#78938a] sm:block"
                  aria-hidden="true"
                />
              </div>
              <form
                onSubmit={handleCheckDelivery}
                className="flex flex-col gap-2 sm:flex-row"
                noValidate
              >
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  value={pincode}
                  onChange={handlePincodeChange}
                  placeholder="6-digit pincode"
                  aria-label="Delivery pincode"
                  aria-invalid={pincodeStatus === "error"}
                  aria-describedby="delivery-result"
                  disabled={pincodeStatus === "loading"}
                  className="h-12 min-w-0 flex-1 border border-[#c7d5d0] bg-white px-4 text-sm font-semibold text-[#10201b] outline-none transition placeholder:font-normal placeholder:text-[#97a49f] focus:border-[#23745f] focus:ring-4 focus:ring-[#23745f]/10 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={pincodeStatus === "loading"}
                  className="inline-flex h-12 min-w-[120px] items-center justify-center gap-2 bg-[#10201b] px-5 text-sm font-bold text-white transition hover:bg-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {pincodeStatus === "loading" ? (
                    <>
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      Checking
                    </>
                  ) : (
                    "Check"
                  )}
                </button>
              </form>

              <AnimatePresence>
                {pincodeStatus !== "idle" && pincodeStatus !== "loading" && (
                  <motion.p
                    id="delivery-result"
                    role={pincodeStatus === "error" ? "alert" : "status"}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, y: -5 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-3 flex items-start gap-2 text-xs font-semibold leading-5 ${
                      pincodeStatus === "success"
                        ? "text-[#23745f]"
                        : pincodeStatus === "unavailable"
                          ? "text-[#9a6713]"
                          : "text-red-600"
                    }`}
                  >
                    {pincodeStatus === "success" && (
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {deliveryMessage}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.isSoldOut}
                className="inline-flex min-h-14 items-center justify-center gap-2 border border-[#23745f] bg-white px-6 py-4 text-sm font-bold text-[#23745f] transition hover:bg-[#eff7f4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:border-[#a8b5b0] disabled:text-[#8d9a95]"
              >
                <ShoppingBag size={18} aria-hidden="true" />
                {product.isSoldOut ? "Sold out" : "Add to cart"}
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={product.isSoldOut}
                className="group inline-flex min-h-14 items-center justify-center gap-2 bg-[#23745f] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:bg-[#a8b5b0]"
              >
                Continue to purchase
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setQuickViewProduct(product)}
              className="mt-4 w-fit text-xs font-bold uppercase tracking-[0.12em] text-[#23745f] underline-offset-4 transition hover:underline"
            >
              Review complete product details
            </button>

            <div className="mt-6 grid gap-3 border-t border-[#dce6e2] pt-5 text-xs font-semibold text-[#63736d] sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={16}
                  className="text-[#23745f]"
                  aria-hidden="true"
                />
                Secure payment processing
              </div>
              <div className="flex items-center gap-2">
                <Truck
                  size={16}
                  className="text-[#23745f]"
                  aria-hidden="true"
                />
                Delivery subject to serviceability
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex items-start gap-3 border-t border-[#d6e2dd] pt-7">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-[#23745f]"
            aria-hidden="true"
          />
          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Product suitability and individual experiences may vary. Review
            the complete ingredients, directions and warnings before use.
            Delivery estimates and payment options must come from the active
            logistics and checkout providers.
          </p>
        </div>
      </div>
    </section>
  );
};