import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const formatReadTime = (readTime) => {
  if (!readTime) return "";
  return readTime.toLowerCase().includes("read") ? readTime : `${readTime} read`;
};

export default function BlogCard({ post, variant = "grid" }) {
  const readTimeLabel = formatReadTime(post.readTime);

  if (variant === "compact") {
    return (
      <article className="group py-4 first:pt-0 last:pb-0">
        <Link
          to={`/blog/${post.id}`}
          className="flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-2 rounded-[6px]"
        >
          {post.image && (
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[6px] bg-[#F1F5F9]">
              <img
                src={post.image}
                alt={post.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-[6px] object-cover object-center transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {post.category && (
              <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.07em] text-[#00488E]">
                {post.category}
              </span>
            )}

            <h3 className="text-[14.5px] sm:text-[15px] font-semibold leading-[1.35] text-[#0F172A] transition-colors duration-150 group-hover:text-[#00488E] line-clamp-2">
              {post.title}
            </h3>

            {(post.author || post.date || readTimeLabel) && (
              <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] font-normal text-[#0F172A]/60">
                {post.author && <span className="text-[#0F172A]/80">{post.author}</span>}
                {post.author && (post.date || readTimeLabel) && (
                  <span aria-hidden="true">·</span>
                )}
                {post.date && <span>{post.date}</span>}
                {post.date && readTimeLabel && <span aria-hidden="true">·</span>}
                {readTimeLabel && <span>{readTimeLabel}</span>}
              </div>
            )}
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col">
      <Link
        to={`/blog/${post.id}`}
        className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-4 rounded-[6px]"
      >
        {post.image && (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#F1F5F9]">
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-[6px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col pt-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            {post.category && (
              <div className="inline-flex items-center gap-1.5 min-w-0">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F7A800]"
                  aria-hidden="true"
                />
                <span className="truncate text-[11.5px] font-medium uppercase tracking-[0.07em] text-[#00488E]">
                  {post.category}
                </span>
              </div>
            )}

            {readTimeLabel && (
              <span className="shrink-0 text-[11.5px] font-normal text-[#0F172A]/55">
                {readTimeLabel}
              </span>
            )}
          </div>

          <h3 className="text-[19px] sm:text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#00488E] mb-2">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="text-[14px] sm:text-[15px] font-normal leading-[1.6] text-[#0F172A]/75 line-clamp-3 mb-4">
              {post.excerpt}
            </p>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#0F172A]/10 pt-3.5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#0F172A]/65 min-w-0">
              {post.author && <span className="text-[#0F172A] truncate">{post.author}</span>}
              {post.author && post.date && (
                <span aria-hidden="true" className="text-[#0F172A]/30">
                  ·
                </span>
              )}
              {post.date && <span>{post.date}</span>}
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-medium text-[#00488E] group-hover:underline underline-offset-4">
              <span>Read</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}