import React from "react";
import { Layers } from "lucide-react";
import { FeaturedSolutionsAbstractSvg } from "../../../svg/ServiceDetailWaveSvgs";

export default function FeaturedSolutions({
  solutions = [],
}) {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20 border-b border-slate-200/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <FeaturedSolutionsAbstractSvg />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white border border-[#00488E]/20 shadow-2xs mb-5 select-none">
            <Layers className="w-4 h-4 text-[#00488E]" />
            <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#00488E]">
              Specialized Solutions
            </span>
          </div>

          <h2 className="heading-section text-[clamp(1.625rem,2.6vw,2.5rem)] leading-[1.15] tracking-[-0.02em] font-semibold text-[#0F172A] mb-4">
            Featured Solutions
          </h2>

          <p className="body-large text-[#0F172A]/80 text-[15px] sm:text-[17px] max-w-2xl leading-[1.65]">
            Powerful systems, strategies, and execution frameworks designed to solve real business challenges and create measurable growth.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs hover:border-[#00488E]/40 hover:shadow-md transition-all duration-300"
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between mb-5">
                  <span className="w-10 h-10 rounded-xl bg-[#F7A800]/15 border border-[#F7A800]/45 flex items-center justify-center text-[#00488E] group-hover:bg-[#00488E] group-hover:text-[#F7A800] transition-colors font-semibold text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[#0F172A]/45">
                    Engineered Solution
                  </span>
                </div>

                {/* Title */}
                <h3 className="heading-card text-[20px] sm:text-[22px] font-semibold leading-[1.3] text-[#0F172A] group-hover:text-[#00488E] transition-colors mb-3">
                  {solution.title}
                </h3>

                {/* Description */}
                <p className="body-normal text-[#0F172A]/75 text-[14px] sm:text-[15px] leading-[1.6] mb-6 font-normal">
                  {solution.description}
                </p>
              </div>

              {/* Tags with Icons */}
              {solution.tags && solution.tags.length > 0 && (
                <div className="pt-5 border-t border-slate-200/70 flex flex-wrap gap-2">
                  {solution.tags.map((tag, tagIndex) => {
                    const TagIcon = solution.tagIcons?.[tagIndex];

                    return (
                      <div
                        key={tag}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F1F5F9] border border-slate-200/80 text-[#00488E] text-xs font-medium hover:border-[#00488E]/40 transition-colors"
                      >
                        {TagIcon && (
                          <TagIcon className="w-3.5 h-3.5 text-[#00488E]" />
                        )}
                        <span>{tag}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}