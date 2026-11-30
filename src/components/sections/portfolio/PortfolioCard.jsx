import React, { memo } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Globe,
} from "lucide-react";

const PortfolioCard = memo(function PortfolioCard({
  item,
  onProjectSelect,
}) {
  const previewImage =
    item.coverImage ||
    item.image ||
    (item.images && item.images.length > 0 ? item.images[0] : null);

  const hasLiveUrl =
    item.liveUrl &&
    item.liveUrl !== "#" &&
    item.liveUrl.trim() !== "";

  const handlePreviewClick = (event) => {
    event.stopPropagation();
    if (hasLiveUrl) {
      window.open(item.liveUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleCardClick = () => {
    onProjectSelect(item);
  };

  const resultText = item.results || item.result;
  const descriptionText = item.shortDescription || item.description;

  return (
    <article
      onClick={handleCardClick}
      className="
        group
        flex
        flex-col
        bg-[#FFFFFF]
        cursor-pointer
      "
    >
      {/* 1. Single Static Image Container — Smooth 20px Curved Corners */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#F1F5F9]">
        {previewImage ? (
          <img
            src={previewImage}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="
              h-full
              w-full
              rounded-[20px]
              object-cover
              object-center
              transition-transform
              duration-500
              group-hover:scale-[1.03]
            "
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between rounded-[20px] bg-[#F1F5F9] p-6 select-none">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F172A]/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F172A]/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#0F172A]/10" />
              </div>
              <span className="text-[11px] font-medium uppercase tracking-[0.04em] text-[#00488E]">
                {item.subCategory || "Web Platform"}
              </span>
            </div>

            <div className="my-auto flex flex-col items-center text-center px-3">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#00488E] shadow-xs">
                <Globe className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-[15px] font-semibold text-[#0F172A] leading-[1.35]">
                {item.client || item.title}
              </p>
              <span className="mt-1 text-[12px] font-normal text-[#0F172A]/65">
                {item.projectType || "Official Web Platform"}
              </span>
            </div>

            <div className="h-1" />
          </div>
        )}
      </div>

      {/* 2. Clean Editorial Content Directly Below the Image */}
      <div className="flex flex-1 flex-col pt-4">
        {/* Category / Service Label + Result */}
        <div className="mb-1.5 flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 min-w-0">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800] shrink-0" aria-hidden="true" />
            <span className="truncate text-[12px] font-medium uppercase tracking-[0.04em] text-[#00488E]">
              {item.category}
              {item.service ? ` · ${item.service}` : ""}
            </span>
          </div>

          {resultText && (
            <span className="shrink-0 text-[12px] font-semibold text-[#0F172A]/80">
              {resultText}
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3
          className="
            text-[19px]
            sm:text-[20px]
            font-semibold
            text-[#0F172A]
            group-hover:text-[#00488E]
            leading-[1.3]
            tracking-[-0.005em]
            transition-colors
            duration-200
          "
        >
          {item.title}
        </h3>

        {/* Existing Project Description */}
        {descriptionText && (
          <p className="mt-2 text-[14px] text-[#0F172A]/75 leading-[1.6] font-normal line-clamp-2">
            {descriptionText}
          </p>
        )}

        {/* Case Study & Optional Live Preview Actions */}
        <div className="mt-4 pt-3 border-t border-[#0F172A]/10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#00488E] group-hover:underline underline-offset-4">
            <span>View Case Study</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>

          {hasLiveUrl && (
            <button
              type="button"
              onClick={handlePreviewClick}
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-[8px]
                border
                border-[#00488E]/20
                bg-[#F1F5F9]
                hover:bg-[#00488E]
                text-[#00488E]
                hover:text-[#FFFFFF]
                px-3
                py-1.5
                text-[12px]
                font-medium
                transition-colors
                duration-200
                cursor-pointer
              "
              title="Open live preview in new tab"
            >
              <span>Live Site</span>
              <ExternalLink size={12} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
});

export default PortfolioCard;