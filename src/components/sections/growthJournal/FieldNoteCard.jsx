import React from "react";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function FieldNoteCard({ entry }) {
  return (
    <article className="group flex h-full flex-col rounded-[14px] border border-[#0F172A]/10 bg-[#FFFFFF] p-4 transition-colors duration-200 hover:border-[#00488E]/40">
      <Link
        to={`/growth-journal/${entry.id}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-2 rounded-[12px]"
      >
        {/* Clean Natural Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#F1F5F9] mb-4">
          <img
            src={entry.image}
            alt={entry.title}
            loading="lazy"
            decoding="async"
            className="h-full w-full rounded-[12px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>

        {/* Category & Metrics Strip */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
            <span className="text-[11.5px] font-medium uppercase tracking-[0.07em] text-[#00488E]">
              {entry.type}
            </span>
          </div>

          {entry.metrics && entry.metrics.length > 0 && (
            <div className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#F1F5F9] px-2.5 py-1 text-[11.5px]">
              <span className="font-semibold text-[#00488E]">{entry.metrics[0].value}</span>
              <span className="text-[#0F172A]/65">{entry.metrics[0].label}</span>
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[19px] sm:text-[20px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#00488E] mb-2.5">
          {entry.title}
        </h3>

        {/* Summary */}
        <p className="text-[14px] sm:text-[14.5px] leading-[1.6] text-[#0F172A]/75 line-clamp-3 mb-4">
          {entry.summary}
        </p>

        {/* Bottom Metadata & Navigation Link */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#0F172A]/10 pt-3.5">
          <div className="flex flex-wrap items-center gap-3 text-[12px] font-medium text-[#0F172A]/60">
            {entry.date && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#00488E]" aria-hidden="true" />
                <span>{entry.date}</span>
              </span>
            )}
            {entry.readingTime && (
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#00488E]" aria-hidden="true" />
                <span>{entry.readingTime}</span>
              </span>
            )}
          </div>

          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F1F5F9] text-[#00488E] transition-colors duration-200 group-hover:bg-[#00488E] group-hover:text-[#FFFFFF]">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
