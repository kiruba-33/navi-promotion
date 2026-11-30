import React from "react";
import { MessageCircle } from "lucide-react";

import ArrowButton from "./ui/ArrowButton";
import { CTAAbstractSvg } from "./svg/SiteCommonWaveSvgs";

export default function CTA() {
  return (
    <section
      className="
        relative
        overflow-hidden
        border-t border-[#0F172A]/10
        py-14
        sm:py-16
        lg:py-20
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <CTAAbstractSvg />
      </div>

      <div
        className="
          relative
          z-10
          max-w-4xl
          mx-auto
          px-5
          sm:px-6
          lg:px-8
          text-center
        "
      >
        {/* HEADING */}
        <h2
          className="
            heading-section
            text-[#0F172A]
            mb-5
          "
        >
          Ready to Grow
          <br className="hidden md:block" />
          {" "}Your Business With Strategic Marketing?
        </h2>

        {/* DESCRIPTION */}
        <p
          className="
            body-large
            text-[#0F172A]/80
            max-w-2xl
            mx-auto
            mb-9
          "
        >
          Partner with Navi Promotions to build a
          scalable, data-driven growth engine for
          your business and unlock long-term
          digital success.
        </p>

        {/* BUTTONS */}
        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-center
            gap-4
          "
        >
          <ArrowButton
            text="Book Strategy Consultation"
            to="/contact"
            variant="yellow"
            className="w-full sm:w-auto justify-center"
          />

          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              justify-center
              gap-3
              w-full
              sm:w-auto
              min-w-[240px]
              px-6
              py-3.5
              rounded-[10px]
              bg-[#FFFFFF]
              border
              border-[#00488E]/25
              text-[14px]
              sm:text-[15px]
              text-[#00488E]
              font-medium
              leading-[1.3]
              transition-colors
              duration-200
              hover:border-[#00488E]
              hover:bg-[#00488E]
              hover:text-[#FFFFFF]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-2
            "
          >
            <MessageCircle
              className="
                w-5
                h-5
                text-current
              "
              aria-hidden="true"
              focusable="false"
            />
            Chat On WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}