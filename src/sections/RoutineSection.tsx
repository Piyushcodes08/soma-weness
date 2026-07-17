import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { routines, products } from "../data/mockData";
import { useApp } from "../context/AppContext";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const RoutineSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const {
    addToCart,
    setQuickViewProduct,
    showToast,
  } = useApp();

  const [activeRoutineId, setActiveRoutineId] =
    React.useState<string | null>(null);

  const toggleRoutine = (routineId: string) => {
    setActiveRoutineId((currentId) =>
      currentId === routineId ? null : routineId,
    );
  };

  const handleAddProduct = (
    product: (typeof products)[number],
  ) => {
    if (product.isSoldOut) {
      showToast(
        `${product.name} is currently sold out.`,
        "error",
      );
      return;
    }

    addToCart(
      product,
      product.sizes?.[0] || "Standard",
      1,
    );

    showToast(
      `${product.name} added to your shopping bag.`,
      "success",
    );
  };

  const handleAddRoutineToCart = (
    routineName: string,
    associatedProductIds: string[],
  ) => {
    const routineProducts = associatedProductIds
      .map((productId) =>
        products.find((product) => product.id === productId),
      )
      .filter(
        (
          product,
        ): product is (typeof products)[number] =>
          Boolean(product),
      );

    const hasMissingProducts =
      routineProducts.length !==
      associatedProductIds.length;

    const unavailableProducts = routineProducts.filter(
      (product) => product.isSoldOut,
    );

    /*
     * Do not add a partial routine while describing it as the
     * complete routine package.
     */
    if (
      hasMissingProducts ||
      unavailableProducts.length > 0
    ) {
      showToast(
        `The complete "${routineName}" routine is currently unavailable. No items were added.`,
        "error",
      );
      return;
    }

    routineProducts.forEach((product) => {
      addToCart(
        product,
        product.sizes?.[0] || "Standard",
        1,
      );
    });

    showToast(
      `Complete "${routineName}" routine added to your shopping bag.`,
      "success",
    );
  };

  return (
    <section
      id="shop-by-routine"
      aria-labelledby="routines-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[460px] w-[460px] rounded-full bg-[#23745f]/10 blur-[145px]"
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

              <Clock size={16} aria-hidden="true" />

              Curated routines
            </div>

            <h2
              id="routines-heading"
              className="font-[Manrope] text-4xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-5xl lg:text-6xl"
            >
              Build a routine
              <span className="block text-[#23745f]">
                around your day.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Explore thoughtfully grouped products for morning,
              post-activity and evening personal-care routines.
            </p>
          </div>

          <div className="flex items-start gap-3 border-l border-[#c8d7d1] pl-5">
            <PackageCheck
              size={18}
              className="mt-0.5 shrink-0 text-[#23745f]"
              aria-hidden="true"
            />

            <p className="max-w-xs text-xs leading-5 text-[#71817c]">
              Expand a routine to review every included product before
              adding it to your cart.
            </p>
          </div>
        </motion.div>

        {/* Routines */}
        {routines.length > 0 ? (
          <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {routines.map((routine, index) => {
              const isExpanded =
                activeRoutineId === routine.id;

              const routineProducts =
                routine.associatedProductIds
                  .map((productId) =>
                    products.find(
                      (product) => product.id === productId,
                    ),
                  )
                  .filter(
                    (
                      product,
                    ): product is (typeof products)[number] =>
                      Boolean(product),
                  );

              const completeRoutineAvailable =
                routineProducts.length ===
                  routine.associatedProductIds.length &&
                routineProducts.every(
                  (product) => !product.isSoldOut,
                );

              const panelId = `routine-panel-${routine.id}`;
              const triggerId = `routine-trigger-${routine.id}`;

              return (
                <motion.article
                  key={routine.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.55,
                    delay: shouldReduceMotion
                      ? 0
                      : (index % 3) * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative overflow-hidden bg-white shadow-[0_16px_45px_rgba(7,27,24,0.06)] transition duration-500 ${
                    isExpanded
                      ? "border border-[#23745f] shadow-[0_24px_70px_rgba(35,116,95,0.15)]"
                      : "border border-[#d7e2de] hover:border-[#a5bdb4] hover:shadow-[0_24px_65px_rgba(7,27,24,0.11)]"
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#dfe8e4]">
                    <img
                      src={routine.image}
                      alt={`${routine.name} routine`}
                      referrerPolicy="no-referrer"
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/75 via-transparent to-black/5" />

                    {/* Time of day */}
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 border border-white/25 bg-white/90 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-[#10201b] backdrop-blur-md">
                      <Clock
                        size={13}
                        className="text-[#23745f]"
                        aria-hidden="true"
                      />

                      {routine.timeOfDay}
                    </span>

                    {/* Number */}
                    <span className="absolute right-4 top-4 font-[Manrope] text-xs font-bold tracking-[0.14em] text-white/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Summary */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
                      <Sparkles size={13} aria-hidden="true" />

                      {routine.associatedProductIds.length}{" "}
                      {routine.associatedProductIds.length === 1
                        ? "product"
                        : "products"}
                    </div>

                    <h3 className="mt-3 font-[Manrope] text-2xl font-bold leading-tight tracking-[-0.035em] text-[#10201b] transition-colors group-hover:text-[#23745f]">
                      {routine.name}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#697873]">
                      {routine.description}
                    </p>

                    {/* Price */}
                    <div className="mt-6 flex items-end justify-between gap-5 border-y border-[#dce6e2] py-5">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#84938e]">
                          Starting from
                        </p>

                        <p className="mt-1 font-[Manrope] text-xl font-bold text-[#10201b]">
                          {formatCurrency(routine.startingPrice)}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.1em] ${
                          completeRoutineAvailable
                            ? "text-[#23745f]"
                            : "text-[#a06814]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 ${
                            completeRoutineAvailable
                              ? "bg-[#23745f]"
                              : "bg-[#bd8124]"
                          }`}
                        />

                        {completeRoutineAvailable
                          ? "Available"
                          : "Partially unavailable"}
                      </span>
                    </div>

                    {/* Accordion control */}
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggleRoutine(routine.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className={`mt-5 flex min-h-12 w-full items-center justify-between gap-4 border px-4 py-3 text-xs font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 ${
                        isExpanded
                          ? "border-[#23745f] bg-[#23745f] text-white"
                          : "border-[#c7d7d1] text-[#10201b] hover:border-[#23745f] hover:text-[#23745f]"
                      }`}
                    >
                      {isExpanded
                        ? "Hide routine products"
                        : "View routine products"}

                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Expanded products */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { height: 0, opacity: 0 }
                        }
                        animate={{
                          height: "auto",
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: shouldReduceMotion
                            ? 0
                            : 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#dce6e2] bg-[#f5f8f7] p-5">
                          <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.16em] text-[#71817c]">
                            Included products
                          </p>

                          {routineProducts.length > 0 ? (
                            <ul className="space-y-2">
                              {routineProducts.map((product) => (
                                <li
                                  key={product.id}
                                  className="grid grid-cols-[52px_1fr_auto] items-center gap-3 border border-[#d8e3df] bg-white p-2.5"
                                >
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setQuickViewProduct(product)
                                    }
                                    aria-label={`Quick view ${product.name}`}
                                    className="h-13 w-13 overflow-hidden bg-[#e5ede9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#23745f]"
                                  >
                                    <img
                                      src={product.primaryImage}
                                      alt=""
                                      aria-hidden="true"
                                      referrerPolicy="no-referrer"
                                      loading="lazy"
                                      className="h-full w-full object-cover"
                                    />
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      setQuickViewProduct(product)
                                    }
                                    className="min-w-0 text-left focus-visible:outline-none focus-visible:underline"
                                  >
                                    <span className="line-clamp-1 text-xs font-bold text-[#10201b] transition hover:text-[#23745f]">
                                      {product.name}
                                    </span>

                                    <span className="mt-1 block text-xs font-semibold text-[#23745f]">
                                      {formatCurrency(
                                        product.sellingPrice,
                                      )}
                                    </span>

                                    {product.isSoldOut && (
                                      <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.1em] text-red-600">
                                        Sold out
                                      </span>
                                    )}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleAddProduct(product)
                                    }
                                    disabled={product.isSoldOut}
                                    aria-label={`Add ${product.name} to cart`}
                                    className="grid h-10 w-10 place-items-center bg-[#23745f] text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:bg-[#a8b5b0]"
                                  >
                                    <ShoppingBag
                                      size={16}
                                      aria-hidden="true"
                                    />
                                  </button>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="border border-[#d8e3df] bg-white p-4 text-xs leading-5 text-[#71817c]">
                              No matching product records were found for
                              this routine.
                            </p>
                          )}

                          {/* Add complete routine */}
                          <button
                            type="button"
                            onClick={() =>
                              handleAddRoutineToCart(
                                routine.name,
                                routine.associatedProductIds,
                              )
                            }
                            disabled={!completeRoutineAvailable}
                            className="group/button mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#23745f] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:bg-[#a8b5b0]"
                          >
                            <ShoppingBag
                              size={16}
                              aria-hidden="true"
                            />

                            {completeRoutineAvailable
                              ? "Add complete routine"
                              : "Complete routine unavailable"}

                            {completeRoutineAvailable && (
                              <ArrowRight
                                size={15}
                                className="transition-transform group-hover/button:translate-x-1"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Accent */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#23745f] transition-transform duration-500 ${
                      isExpanded
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="border border-[#d7e2de] bg-white px-6 py-14 text-center">
            <Clock
              size={34}
              className="mx-auto text-[#8ca198]"
              aria-hidden="true"
            />

            <h3 className="mt-5 font-[Manrope] text-xl font-bold text-[#10201b]">
              New routines are coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
              Curated product routines have not yet been added.
            </p>
          </div>
        )}

        {/* Responsible note */}
        <div className="mt-8 flex items-start gap-3 border-t border-[#d6e2dd] pt-7">
          <CheckCircle2
            size={17}
            className="mt-0.5 shrink-0 text-[#23745f]"
            aria-hidden="true"
          />

          <p className="max-w-4xl text-xs leading-5 text-[#71817c]">
            Curated routines are provided for convenient product discovery.
            They do not guarantee a particular wellness outcome. Review
            every included product’s ingredients, directions and warnings
            before use.
          </p>
        </div>
      </div>
    </section>
  );
};