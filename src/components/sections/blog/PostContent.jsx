import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Heart,
  Share2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { blogs } from "../../../data/blogs";
import BookStrategyModal from "../../ui/BookStrategyModal";
import BlogCard from "./BlogCard";
import { BlogRelatedAbstractSvg } from "../../svg/SiteCommonWaveSvgs";

const formatReadTime = (readTime, content = "") => {
  if (readTime) {
    return readTime.toLowerCase().includes("read") ? readTime : `${readTime} read`;
  }
  const minutes = Math.max(1, Math.ceil(content.split(/\s+/).length / 200));
  return `${minutes} min read`;
};

const toSectionId = (text, index) =>
  `section-${index}-${text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

const renderInlineText = (text) => {
  if (!text) return null;
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#0F172A]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
};

const parseArticleBlocks = (rawContent) => {
  if (!rawContent) return [];
  const lines = rawContent.split("\n");
  const blocks = [];
  let paragraphLines = [];
  let listItems = [];
  let listType = null;

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push({
        type: "p",
        content: paragraphLines.join(" ").trim(),
      });
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({
        type: listType,
        items: listItems,
      });
      listItems = [];
      listType = null;
    }
  };

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i].trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("# ")) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      const content = line.replace("## ", "").trim();
      blocks.push({
        type: "h2",
        id: toSectionId(content, blocks.length),
        content,
      });
    } else if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      blocks.push({
        type: "h3",
        content: line.replace("### ", "").trim(),
      });
    } else if (line.startsWith("> ")) {
      flushParagraph();
      flushList();
      blocks.push({
        type: "quote",
        content: line.replace(/^>\s*/, "").trim(),
      });
    } else if (line.startsWith("* ") || line.startsWith("- ")) {
      flushParagraph();
      if (listType && listType !== "ul") flushList();
      listType = "ul";
      listItems.push(line.replace(/^[*-]\s*/, "").trim());
    } else if (/^\d+\.\s/.test(line)) {
      flushParagraph();
      if (listType && listType !== "ol") flushList();
      listType = "ol";
      listItems.push(line.replace(/^\d+\.\s*/, "").trim());
    } else {
      flushList();
      paragraphLines.push(line);
    }
  }

  flushParagraph();
  flushList();
  return blocks;
};

export default function PostContent({ post }) {
  const [likes, setLikes] = useState(post.likes || 42);
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const readTimeLabel = formatReadTime(post.readTime, post.content);
  const contentBlocks = useMemo(() => parseArticleBlocks(post.content), [post.content]);
  const sectionHeadings = useMemo(
    () => contentBlocks.filter((block) => block.type === "h2"),
    [contentBlocks]
  );

  // Prioritize articles in matching category, then fill up to 3 from other articles
  const relatedPosts = useMemo(() => {
    const others = blogs.filter((item) => item.id !== post.id);
    const sameCategory = others.filter((item) => item.category === post.category);
    const differentCategory = others.filter((item) => item.category !== post.category);
    return [...sameCategory, ...differentCategory].slice(0, 3);
  }, [post.id, post.category]);

  const handleLike = () => {
    setLikes((prev) => (isLiked ? prev - 1 : prev + 1));
    setIsLiked((prev) => !prev);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <article className="min-h-screen bg-[#FFFFFF] selection:bg-[#00488E] selection:text-[#FFFFFF]">
      {/* =========================================================
          1. EDITORIAL ARTICLE HEADER
         ========================================================= */}
      <header className="pt-28 pb-8 sm:pt-32 sm:pb-10">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-7">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#00488E] hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Editorial</span>
            </Link>
          </div>

          {/* Category Eyebrow */}
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#F7A800]" aria-hidden="true" />
            <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#00488E]">
              {post.category}
            </span>
          </div>

          {/* Headline */}
          <h1 className="heading-display text-[clamp(1.875rem,3.3vw,2.75rem)] font-semibold leading-[1.16] tracking-[-0.02em] text-[#0F172A] mb-5">
            {post.title}
          </h1>

          {/* Subtitle / Excerpt */}
          {post.excerpt && (
            <p className="body-large text-[17px] sm:text-[19px] leading-[1.6] text-[#0F172A]/75 mb-8 max-w-3xl">
              {post.excerpt}
            </p>
          )}

          {/* Editorial Byline & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[#0F172A]/10 py-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#0F172A]/70">
              {post.author && (
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#F1F5F9] text-[13px] font-semibold text-[#00488E]">
                    {post.author.charAt(0)}
                  </span>
                  <span className="text-[#0F172A]">{post.author}</span>
                </div>
              )}

              {post.date && (
                <div className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#00488E]" aria-hidden="true" />
                  <span>{post.date}</span>
                </div>
              )}

              {readTimeLabel && (
                <div className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#00488E]" aria-hidden="true" />
                  <span>{readTimeLabel}</span>
                </div>
              )}
            </div>

            {/* Minimal Article Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleLike}
                aria-pressed={isLiked}
                title="Appreciate article"
                className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3.5 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                  isLiked
                    ? "border-[#F7A800]/60 bg-[#F7A800]/15 text-[#0F172A]"
                    : "border-[#0F172A]/15 bg-[#FFFFFF] text-[#00488E] hover:bg-[#F1F5F9]"
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${
                    isLiked ? "fill-[#F7A800] text-[#0F172A]" : "text-[#00488E]"
                  }`}
                  aria-hidden="true"
                />
                <span>{likes}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                title="Copy article link"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#0F172A]/15 bg-[#FFFFFF] px-3.5 py-1.5 text-[12px] font-medium text-[#00488E] transition-colors hover:border-[#00488E] hover:bg-[#00488E] hover:text-[#FFFFFF] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#F7A800]" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================
          2. FEATURED ARTICLE IMAGE — NATURAL COLOURS, NO OVERLAYS
         ========================================================= */}
      <figure className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[20px] bg-[#F1F5F9]">
          <img
            src={post.image}
            alt={post.title}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full rounded-[20px] object-cover object-center"
          />
        </div>
      </figure>

      {/* =========================================================
          3. EDITORIAL READING BODY & SUPPORTING CONTENTS RAIL
         ========================================================= */}
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-6">
              {contentBlocks.map((block, idx) => {
                if (block.type === "h2") {
                  return (
                    <h2
                      key={idx}
                      id={block.id}
                      className="scroll-mt-28 pt-6 first:pt-0 text-[24px] sm:text-[28px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#0F172A] flex items-start gap-3"
                    >
                      <span
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F7A800]"
                        aria-hidden="true"
                      />
                      <span>{block.content}</span>
                    </h2>
                  );
                }

                if (block.type === "h3") {
                  return (
                    <h3
                      key={idx}
                      className="pt-4 text-[19px] sm:text-[21px] font-semibold leading-[1.3] text-[#0F172A]"
                    >
                      {block.content}
                    </h3>
                  );
                }

                if (block.type === "quote") {
                  return (
                    <blockquote
                      key={idx}
                      className="my-6 border-l-2 border-[#F7A800] pl-5 text-[17px] sm:text-[18px] italic leading-[1.7] text-[#0F172A]"
                    >
                      {renderInlineText(block.content)}
                    </blockquote>
                  );
                }

                if (block.type === "ul") {
                  return (
                    <ul key={idx} className="space-y-3 py-1 pl-1">
                      {block.items.map((itemText, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-3 text-[16px] sm:text-[17px] leading-[1.7] text-[#0F172A]/85"
                        >
                          <span
                            className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00488E]"
                            aria-hidden="true"
                          />
                          <span>{renderInlineText(itemText)}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === "ol") {
                  return (
                    <ol key={idx} className="space-y-3 py-1 pl-1">
                      {block.items.map((itemText, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-3 text-[16px] sm:text-[17px] leading-[1.7] text-[#0F172A]/85"
                        >
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#F1F5F9] text-[12px] font-semibold text-[#00488E]">
                            {itemIdx + 1}
                          </span>
                          <span>{renderInlineText(itemText)}</span>
                        </li>
                      ))}
                    </ol>
                  );
                }

                const isLeadParagraph = idx === 0;
                if (isLeadParagraph) {
                  return (
                    <p
                      key={idx}
                      className="border-b border-[#0F172A]/10 pb-6 text-[18px] sm:text-[19px] font-normal leading-[1.72] text-[#0F172A]"
                    >
                      {renderInlineText(block.content)}
                    </p>
                  );
                }

                return (
                  <p
                    key={idx}
                    className="text-[16px] sm:text-[17.5px] font-normal leading-[1.78] text-[#0F172A]/85"
                  >
                    {renderInlineText(block.content)}
                  </p>
                );
              })}

              {/* Topics & Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="border-t border-[#0F172A]/10 pt-8 mt-10">
                  <span className="mb-3 block text-[12px] font-medium uppercase tracking-[0.1em] text-[#0F172A]/55">
                    Topics Covered
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[8px] bg-[#F1F5F9] px-3 py-1.5 text-[12px] font-medium text-[#00488E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Author Card */}
              <div className="mt-10 flex items-start gap-4 rounded-[16px] bg-[#F1F5F9] p-6 sm:p-7">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#00488E] text-[16px] font-semibold text-[#FFFFFF]">
                  {post.author ? post.author.charAt(0) : "N"}
                </div>
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#00488E]">
                    Author
                  </span>
                  <h3 className="mt-0.5 text-[17px] font-semibold text-[#0F172A]">
                    {post.author}
                  </h3>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[#0F172A]/75">
                    Editorial contributor and growth strategist at Navi Promotions, writing on digital brand systems and sustainable business growth.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Editorial Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              {sectionHeadings.length > 0 && (
                <div className="rounded-[16px] border border-[#0F172A]/10 bg-[#FFFFFF] p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
                    <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#00488E]">
                      In This Article
                    </span>
                  </div>
                  <nav aria-label="Article sections">
                    <ul className="space-y-2.5">
                      {sectionHeadings.map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            className="block text-[13.5px] font-medium leading-[1.45] text-[#0F172A]/75 transition-colors hover:text-[#00488E]"
                          >
                            {heading.content}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}

              {/* Editorial Strategy Callout */}
              <div className="rounded-[16px] bg-[#F1F5F9] p-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#00488E]">
                  Advisory
                </span>
                <h3 className="mt-2 text-[19px] font-semibold leading-[1.3] text-[#0F172A]">
                  Apply these strategies to your brand
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#0F172A]/75">
                  Speak with the Navi Promotions strategy team to build measurable digital growth.
                </p>
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-[#00488E] px-4 py-2.5 text-[13px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#0F172A] cursor-pointer"
                >
                  <span>Book Strategy Call</span>
                  <ArrowUpRight className="h-4 w-4 text-[#F7A800]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* =========================================================
          4. RELATED ARTICLES — CLEAN EDITORIAL GRID
         ========================================================= */}
      {relatedPosts.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="relative overflow-hidden border-t border-[#0F172A]/10 py-14 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 select-none"
          >
            <BlogRelatedAbstractSvg />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
                  <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#00488E]">
                    Further Reading
                  </span>
                </div>
                <h2
                  id="related-articles-heading"
                  className="text-[clamp(1.625rem,2.4vw,2.125rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[#0F172A]"
                >
                  More From Navi Editorial
                </h2>
              </div>

              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#00488E] hover:underline underline-offset-4"
              >
                <span>View All Articles</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((related) => (
                <div
                  key={related.id}
                  className="rounded-[20px] bg-[#FFFFFF] p-5 transition-colors"
                >
                  <BlogCard post={related} surfaceClass="bg-[#FFFFFF]" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Strategy Form Modal */}
      <BookStrategyModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
      />
    </article>
  );
}
