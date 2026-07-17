import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Gift,
  LoaderCircle,
  LockKeyhole,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useApp } from "../context/AppContext";

type SubscriptionStatus =
  | "idle"
  | "loading"
  | "success"
  | "error";

type SubscriptionResponse = {
  success: boolean;
  message?: string;
  couponCode?: string;
  whatsappSubscribed?: boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9]{10,15}$/;

export const NewsletterSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { showToast } = useApp();

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [whatsappOptIn, setWhatsappOptIn] =
    React.useState(false);
  const [phone, setPhone] = React.useState("");
  const [emailConsent, setEmailConsent] =
    React.useState(false);

  const [status, setStatus] =
    React.useState<SubscriptionStatus>("idle");
  const [errorMessage, setErrorMessage] =
    React.useState("");
  const [couponCode, setCouponCode] =
    React.useState<string | null>(null);
  const [whatsappSubscribed, setWhatsappSubscribed] =
    React.useState(false);

  const clearError = () => {
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handlePhoneChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const value = event.target.value
      .replace(/[^\d+]/g, "")
      .slice(0, 16);

    setPhone(value);
    clearError();
  };

  const handleSubscribe = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPhone = phone.replace(/[^\d+]/g, "");

    setErrorMessage("");

    if (normalizedName.length < 2) {
      setStatus("error");
      setErrorMessage("Please enter your name.");
      return;
    }

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!emailConsent) {
      setStatus("error");
      setErrorMessage(
        "Please confirm that you agree to receive email updates.",
      );
      return;
    }

    if (
      whatsappOptIn &&
      !PHONE_PATTERN.test(normalizedPhone)
    ) {
      setStatus("error");
      setErrorMessage(
        "Please enter a valid WhatsApp number with country code.",
      );
      return;
    }

    setStatus("loading");
    setCouponCode(null);

    try {
      const response = await fetch(
        "/api/newsletter/subscribe",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: normalizedName,
            email: normalizedEmail,
            emailConsent: true,
            whatsappOptIn,
            phone: whatsappOptIn
              ? normalizedPhone
              : undefined,
            source: "homepage-newsletter",
          }),
        },
      );

      const data: SubscriptionResponse | null =
        await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            "We couldn’t complete your subscription. Please try again.",
        );
      }

      setCouponCode(data.couponCode || null);
      setWhatsappSubscribed(
        Boolean(data.whatsappSubscribed),
      );
      setStatus("success");

      showToast(
        data.message || "Your subscription is confirmed.",
        "success",
      );
    } catch (error) {
      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setWhatsappOptIn(false);
    setEmailConsent(false);
    setCouponCode(null);
    setWhatsappSubscribed(false);
    setErrorMessage("");
    setStatus("idle");
  };

  return (
    <section
      id="newsletter-signup"
      aria-labelledby="newsletter-heading"
      className="relative isolate overflow-hidden bg-[#071b18] py-16 text-white sm:py-20 lg:py-28"
    >
      {/* Background styling */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[480px] w-[480px] rounded-full bg-[#2e9175]/15 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-56 right-0 h-[540px] w-[540px] rounded-full bg-[#e8ff70]/[0.08] blur-[165px]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid overflow-hidden border border-white/15 bg-white/[0.045] backdrop-blur-md lg:grid-cols-[0.82fr_1.18fr]"
        >
          {/* Offer panel */}
          <div className="relative flex flex-col justify-between border-b border-white/15 p-7 sm:p-10 lg:min-h-[650px] lg:border-b-0 lg:border-r lg:p-12 xl:p-14">
            <div>
              <div className="inline-flex items-center gap-2 border border-[#a9e8d0]/30 bg-[#a9e8d0]/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#a9e8d0]">
                <Gift size={15} aria-hidden="true" />
                Subscriber welcome offer
              </div>

              <div className="mt-12">
                <p className="font-[Manrope] text-[clamp(5rem,10vw,8rem)] font-bold leading-none tracking-[-0.08em] text-[#e8ff70]">
                  10%
                </p>

                <h2 className="mt-2 font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                  off an eligible first order
                </h2>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
                  Join the Soma Wellness community for product updates,
                  educational content and subscriber offers.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-3 border-t border-white/15 pt-6 text-xs font-medium text-white/55 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {[
                "New product updates",
                "Routine education",
                "Subscriber offers",
                "Unsubscribe anytime",
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-2"
                >
                  <Check
                    size={14}
                    className="text-[#a9e8d0]"
                    aria-hidden="true"
                  />
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          {/* Form or confirmation */}
          <div className="flex min-h-[650px] items-center bg-white p-7 text-[#10201b] sm:p-10 lg:p-12 xl:p-16">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  aria-live="polite"
                  className="w-full"
                >
                  <div className="grid h-16 w-16 place-items-center bg-[#e7f3ed] text-[#23745f]">
                    <CheckCircle2
                      size={31}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#23745f]">
                    Subscription confirmed
                  </p>

                  <h2 className="mt-3 font-[Manrope] text-4xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-5xl">
                    Welcome,
                    <span className="block text-[#23745f]">
                      {name.trim()}.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-[#63736d]">
                    Your subscription has been confirmed for{" "}
                    <strong className="font-semibold text-[#10201b]">
                      {email.trim()}
                    </strong>
                    .
                  </p>

                  {couponCode && (
                    <div className="mt-7 max-w-sm border border-[#cbded6] bg-[#f1f7f4] p-5">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#71817c]">
                        Eligible welcome code
                      </p>

                      <p className="mt-2 select-all font-mono text-2xl font-bold tracking-[0.16em] text-[#23745f]">
                        {couponCode}
                      </p>
                    </div>
                  )}

                  {whatsappOptIn && (
                    <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-[#63736d]">
                      <MessageCircle
                        size={15}
                        className="mt-0.5 shrink-0 text-[#23745f]"
                        aria-hidden="true"
                      />

                      {whatsappSubscribed
                        ? "WhatsApp consent was successfully registered."
                        : "Email subscription succeeded, but WhatsApp registration was not confirmed."}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 border border-[#b9ccc5] px-6 py-3 text-sm font-bold text-[#10201b] transition hover:border-[#10201b] hover:bg-[#10201b] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
                  >
                    Subscribe another email
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full"
                >
                  <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
                    <span className="h-px w-8 bg-[#23745f]" />
                    <Sparkles size={15} aria-hidden="true" />
                    Join the community
                  </div>

                  <h2
                    id="newsletter-heading"
                    className="font-[Manrope] text-4xl font-bold leading-[1.05] tracking-[-0.05em] text-[#10201b] sm:text-5xl"
                  >
                    Good routines
                    <span className="block text-[#23745f]">
                      start here.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#63736d]">
                    Subscribe for product launches, practical personal-care
                    education and selected promotional offers.
                  </p>

                  <form
                    onSubmit={handleSubscribe}
                    noValidate
                    className="mt-8"
                  >
                    {/* Name and email */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="newsletter-name"
                          className="mb-2 block text-[10px] font-bold uppercase tracking-[0.13em] text-[#52615c]"
                        >
                          First name
                        </label>

                        <div className="relative">
                          <UserRound
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#82928c]"
                            aria-hidden="true"
                          />

                          <input
                            id="newsletter-name"
                            type="text"
                            autoComplete="given-name"
                            value={name}
                            onChange={(event) => {
                              setName(event.target.value);
                              clearError();
                            }}
                            placeholder="Your name"
                            disabled={status === "loading"}
                            className="h-13 w-full border border-[#c8d6d1] bg-[#f7f9f8] pl-11 pr-4 text-sm font-semibold outline-none transition placeholder:font-normal placeholder:text-[#98a59f] focus:border-[#23745f] focus:bg-white focus:ring-4 focus:ring-[#23745f]/10 disabled:opacity-60"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="newsletter-email"
                          className="mb-2 block text-[10px] font-bold uppercase tracking-[0.13em] text-[#52615c]"
                        >
                          Email address
                        </label>

                        <div className="relative">
                          <Mail
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#82928c]"
                            aria-hidden="true"
                          />

                          <input
                            id="newsletter-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => {
                              setEmail(event.target.value);
                              clearError();
                            }}
                            placeholder="you@example.com"
                            disabled={status === "loading"}
                            className="h-13 w-full border border-[#c8d6d1] bg-[#f7f9f8] pl-11 pr-4 text-sm font-semibold outline-none transition placeholder:font-normal placeholder:text-[#98a59f] focus:border-[#23745f] focus:bg-white focus:ring-4 focus:ring-[#23745f]/10 disabled:opacity-60"
                          />
                        </div>
                      </div>
                    </div>

                    {/* WhatsApp opt-in */}
                    <div className="mt-5 border border-[#d9e4df] bg-[#f5f8f7] p-4">
                      <label className="flex cursor-pointer items-start gap-3">
                        <input
                          type="checkbox"
                          checked={whatsappOptIn}
                          onChange={(event) => {
                            setWhatsappOptIn(
                              event.target.checked,
                            );

                            if (!event.target.checked) {
                              setPhone("");
                            }

                            clearError();
                          }}
                          disabled={status === "loading"}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#23745f]"
                        />

                        <span>
                          <span className="flex items-center gap-2 text-xs font-bold text-[#10201b]">
                            <MessageCircle
                              size={14}
                              className="text-[#23745f]"
                              aria-hidden="true"
                            />
                            Receive WhatsApp updates
                          </span>

                          <span className="mt-1 block text-[11px] leading-5 text-[#71817c]">
                            Optional consent for order-related updates and
                            selected marketing messages.
                          </span>
                        </span>
                      </label>

                      <AnimatePresence>
                        {whatsappOptIn && (
                          <motion.div
                            initial={
                              shouldReduceMotion
                                ? false
                                : { opacity: 0, height: 0 }
                            }
                            animate={{
                              opacity: 1,
                              height: "auto",
                            }}
                            exit={{
                              opacity: 0,
                              height: 0,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4">
                              <label
                                htmlFor="newsletter-phone"
                                className="mb-2 block text-[10px] font-bold uppercase tracking-[0.13em] text-[#52615c]"
                              >
                                WhatsApp number with country code
                              </label>

                              <input
                                id="newsletter-phone"
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                value={phone}
                                onChange={handlePhoneChange}
                                placeholder="+91XXXXXXXXXX"
                                disabled={status === "loading"}
                                className="h-12 w-full border border-[#c8d6d1] bg-white px-4 text-sm font-semibold outline-none transition placeholder:font-normal placeholder:text-[#98a59f] focus:border-[#23745f] focus:ring-4 focus:ring-[#23745f]/10 disabled:opacity-60"
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Email consent */}
                    <label className="mt-5 flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={emailConsent}
                        onChange={(event) => {
                          setEmailConsent(event.target.checked);
                          clearError();
                        }}
                        disabled={status === "loading"}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#23745f]"
                      />

                      <span className="text-[11px] leading-5 text-[#71817c]">
                        I agree to receive promotional and educational
                        emails and understand that I can unsubscribe at any
                        time.
                      </span>
                    </label>

                    {/* Error */}
                    <AnimatePresence>
                      {status === "error" && (
                        <motion.p
                          role="alert"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, y: -5 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-4 border-l-2 border-red-500 bg-red-50 px-3 py-2 text-xs font-semibold leading-5 text-red-700"
                        >
                          {errorMessage}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="group mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2 bg-[#23745f] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === "loading" ? (
                        <>
                          <LoaderCircle
                            size={18}
                            className="animate-spin"
                            aria-hidden="true"
                          />
                          Subscribing
                        </>
                      ) : (
                        <>
                          Join and check eligibility
                          <ArrowRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>

                    {/* Privacy */}
                    <div className="mt-6 flex items-start gap-2 border-t border-[#dce6e2] pt-5">
                      <LockKeyhole
                        size={15}
                        className="mt-0.5 shrink-0 text-[#23745f]"
                        aria-hidden="true"
                      />

                      <p className="text-[10px] leading-5 text-[#71817c]">
                        Contact information should be stored and processed
                        according to your published privacy policy.
                        Welcome-offer eligibility and exclusions may apply.
                      </p>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};