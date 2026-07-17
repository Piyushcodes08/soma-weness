import React from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  LockKeyhole,
  Mail,
  Phone,
  ShieldAlert,
} from "lucide-react";
import { useApp } from "../context/AppContext";

type FraudNoticeSectionProps = {
  reportEmail?: string;
  supportPhone?: string;
  reportUrl?: string;
};

export const FraudNoticeSection: React.FC<
  FraudNoticeSectionProps
> = ({
  reportEmail,
  supportPhone,
  reportUrl,
}) => {
  const { showToast } = useApp();

  const handleReportActivity = () => {
    if (reportUrl) {
      const reportWindow = window.open(
        reportUrl,
        "_blank",
        "noopener,noreferrer",
      );

      if (!reportWindow) {
        showToast(
          "Your browser blocked the reporting page. Please allow pop-ups and try again.",
          "error",
        );
      }

      return;
    }

    if (reportEmail) {
      const subject = encodeURIComponent(
        "Report suspicious payment request",
      );

      const body = encodeURIComponent(
        [
          "Hello Soma Wellness Compliance Team,",
          "",
          "I would like to report a suspicious communication or payment request.",
          "",
          "Please include:",
          "• Date and time of communication:",
          "• Platform or channel:",
          "• Sender name/number:",
          "• Description:",
          "",
          "I will attach relevant screenshots where available.",
        ].join("\n"),
      );

      window.location.href = `mailto:${reportEmail}?subject=${subject}&body=${body}`;
      return;
    }

    showToast(
      "A fraud-reporting channel has not been configured. Please use the official customer-support page.",
      "info",
    );
  };

  return (
    <section
      id="fraud-protection-strip"
      aria-labelledby="fraud-notice-heading"
      className="relative overflow-hidden border-y border-[#ead7a4] bg-[#fff9e9]"
    >
      {/* Decorative glow */}
      <div
        aria-hidden="true"
        className="absolute -left-24 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-amber-300/15 blur-[90px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-7 sm:px-8 lg:px-12 lg:py-8 xl:px-16">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
          {/* Notice */}
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center border border-[#dfc47e] bg-[#fff2c7] text-[#8b5d08]">
              <ShieldAlert
                size={22}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h2
                  id="fraud-notice-heading"
                  className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#7c5107]"
                >
                  Payment and fraud protection
                </h2>

                <span className="inline-flex items-center gap-1.5 border border-[#e2cc94] bg-white/70 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#7c5a13]">
                  <LockKeyhole size={11} aria-hidden="true" />
                  Stay alert
                </span>
              </div>

              <p className="max-w-4xl text-xs font-medium leading-6 text-[#6d5a31] sm:text-sm">
                Make payments only through the official Soma Wellness
                website or confirmed marketplace storefronts. Do not send
                money to personal accounts, unfamiliar UPI IDs, unofficial
                links or unverified messaging numbers.
              </p>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold text-[#7b673c]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    size={13}
                    className="text-[#8b6a20]"
                    aria-hidden="true"
                  />
                  Verify the website address
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    size={13}
                    className="text-[#8b6a20]"
                    aria-hidden="true"
                  />
                  Never disclose OTP or payment PIN
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2
                    size={13}
                    className="text-[#8b6a20]"
                    aria-hidden="true"
                  />
                  Preserve screenshots and transaction details
                </span>
              </div>
            </div>
          </div>

          {/* Contacts and reporting */}
          <div className="flex flex-col gap-3 border-t border-[#e6d5a8] pt-5 lg:min-w-[310px] lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {(reportEmail || supportPhone) && (
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {reportEmail && (
                  <a
                    href={`mailto:${reportEmail}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#705015] transition hover:text-[#9a6506] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c48a18]"
                  >
                    <Mail
                      size={15}
                      className="text-[#9a6a0c]"
                      aria-hidden="true"
                    />
                    {reportEmail}
                  </a>
                )}

                {supportPhone && (
                  <a
                    href={`tel:${supportPhone.replace(
                      /[^\d+]/g,
                      "",
                    )}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#705015] transition hover:text-[#9a6506] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c48a18]"
                  >
                    <Phone
                      size={15}
                      className="text-[#9a6a0c]"
                      aria-hidden="true"
                    />
                    {supportPhone}
                  </a>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={handleReportActivity}
              className="group inline-flex min-h-11 w-full items-center justify-center gap-2 bg-[#7d570d] px-5 py-3 text-xs font-bold text-white transition duration-300 hover:bg-[#5f4108] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#c9962c]/25"
            >
              Report a suspicious request

              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};