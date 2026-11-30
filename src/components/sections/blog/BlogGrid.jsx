import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BlogCard from "./BlogCard";

const formatReadTime = (readTime) => {
  if (!readTime) return "";
  return readTime.toLowerCase().includes("read") ? readTime : `${readTime} read`;
};

function ArticleMetadata({ author, date, readTime }) {
  const readTimeLabel = formatReadTime(readTime);
  if (!author && !date && !readTimeLabel) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#0F172A]/65">
      {author && <span className="text-[#0F172A]">{author}</span>}
      {author && date && (
        <span aria-hidden="true" className="text-[#0F172A]/30">
          ·
        </span>
      )}
      {date && <span>{date}</span>}
      {(author || date) && readTimeLabel && (
        <span aria-hidden="true" className="text-[#0F172A]/30">
          ·
        </span>
      )}
      {readTimeLabel && <span>{readTimeLabel}</span>}
    </div>
  );
}

function PrimaryFeaturedColumn({ post }) {
  if (!post) return null;

  return (
    <article className="group flex flex-col">
      <Link
        to={`/blog/${post.id}`}
        className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-4 rounded-[6px]"
      >
        {post.image && (
          <div className="aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#F1F5F9] mb-4">
            <img
              src={post.image}
              alt={post.title}
              decoding="async"
              className="h-full w-full rounded-[6px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        )}

        {post.category && (
          <div className="mb-2.5 inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
            <span className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#00488E]">
              {post.category}
            </span>
          </div>
        )}

        <h2 className="text-[clamp(1.625rem,2.2vw,2.125rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#00488E] mb-3">
          {post.title}
        </h2>

        {post.excerpt && (
          <p className="text-[14.5px] sm:text-[15.5px] font-normal leading-[1.65] text-[#0F172A]/75 mb-4">
            {post.excerpt}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0F172A]/10 pt-3.5">
          <ArticleMetadata
            author={post.author}
            date={post.date}
            readTime={post.readTime}
          />
          <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#00488E] group-hover:underline underline-offset-4">
            <span>Read Story</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}

function SecondaryStoriesColumn({ posts = [] }) {
  if (posts.length === 0) return null;

  return (
    <div className="divide-y divide-[#0F172A]/10">
      {posts.map((post, idx) => (
        <article
          key={post.id}
          className={`group ${idx === 0 ? "pb-6" : "py-6"} last:pb-0`}
        >
          <Link
            to={`/blog/${post.id}`}
            className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-4 rounded-[6px]"
          >
            {post.image && (
              <div className="aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-[#F1F5F9] mb-3.5">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-[6px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            )}

            {post.category && (
              <div className="mb-1.5 inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#00488E]">
                  {post.category}
                </span>
              </div>
            )}

            <h3 className="text-[19px] sm:text-[21px] font-semibold leading-[1.28] tracking-[-0.01em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#00488E] mb-2">
              {post.title}
            </h3>

            {post.excerpt && (
              <p className="text-[14px] font-normal leading-[1.6] text-[#0F172A]/75 line-clamp-2 mb-3">
                {post.excerpt}
              </p>
            )}

            <ArticleMetadata
              author={post.author}
              date={post.date}
              readTime={post.readTime}
            />
          </Link>
        </article>
      ))}
    </div>
  );
}

function CategoryEditorialSection({ category, posts, onSelectCategory }) {
  if (!posts || posts.length === 0) return null;

  const leadPost = posts[0];
  const supportingPosts = posts.slice(1);

  return (
    <section
      aria-labelledby={`category-section-${category.toLowerCase().replace(/\s+/g, "-")}`}
      className="border-t border-[#0F172A]/15 pt-8 sm:pt-10"
    >
      {/* Category Section Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#F7A800]" aria-hidden="true" />
          <h2
            id={`category-section-${category.toLowerCase().replace(/\s+/g, "-")}`}
            className="text-[22px] sm:text-[26px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#0F172A]"
          >
            {category}
          </h2>
        </div>

        {onSelectCategory && (
          <button
            type="button"
            onClick={() => {
              onSelectCategory(category);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#00488E] hover:underline underline-offset-4 cursor-pointer"
          >
            <span>More in {category}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Category Feature Layout */}
      {supportingPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Large Featured Article on the Left */}
          <article className="group lg:col-span-7">
            <Link
              to={`/blog/${leadPost.id}`}
              className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-4 rounded-[6px]"
            >
              {leadPost.image && (
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#F1F5F9] mb-4">
                  <img
                    src={leadPost.image}
                    alt={leadPost.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-[6px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              )}

              <h3 className="text-[20px] sm:text-[24px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#00488E] mb-2.5">
                {leadPost.title}
              </h3>

              {leadPost.excerpt && (
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#0F172A]/75 mb-3.5">
                  {leadPost.excerpt}
                </p>
              )}

              <ArticleMetadata
                author={leadPost.author}
                date={leadPost.date}
                readTime={leadPost.readTime}
              />
            </Link>
          </article>

          {/* Supporting Articles on the Right */}
          <div className="lg:col-span-5 divide-y divide-[#0F172A]/10 lg:border-l lg:border-[#0F172A]/10 lg:pl-8">
            {supportingPosts.map((post) => (
              <BlogCard key={post.id} post={post} variant="compact" />
            ))}
          </div>
        </div>
      ) : (
        /* Single-Article Category Editorial Strip (No empty placeholders) */
        <article className="group">
          <Link
            to={`/blog/${leadPost.id}`}
            className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] focus-visible:ring-offset-4 rounded-[6px]"
          >
            {leadPost.image && (
              <div className="md:col-span-5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#F1F5F9]">
                  <img
                    src={leadPost.image}
                    alt={leadPost.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-[6px] object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </div>
            )}

            <div className={leadPost.image ? "md:col-span-7" : "md:col-span-12"}>
              <span className="mb-2 inline-block text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#00488E]">
                Featured in {leadPost.category}
              </span>

              <h3 className="text-[20px] sm:text-[24px] font-semibold leading-[1.26] tracking-[-0.015em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#00488E] mb-2.5">
                {leadPost.title}
              </h3>

              {leadPost.excerpt && (
                <p className="text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#0F172A]/75 mb-4 max-w-2xl">
                  {leadPost.excerpt}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <ArticleMetadata
                  author={leadPost.author}
                  date={leadPost.date}
                  readTime={leadPost.readTime}
                />

                <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#00488E] group-hover:underline underline-offset-4">
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        </article>
      )}
    </section>
  );
}

export default function BlogGrid({
  posts = [],
  allPosts = [],
  categories = [],
  isFiltered = false,
  activeCategory = "All",
  onSelectCategory,
  onResetFilters,
}) {
  if (posts.length === 0) {
    return (
      <section className="py-16 text-center">
        <div className="mx-auto max-w-md rounded-[8px] bg-[#F1F5F9] px-6 py-10">
          <h2 className="text-[20px] font-semibold text-[#0F172A] mb-2">
            No matching articles found
          </h2>
          <p className="text-[14.5px] leading-[1.6] text-[#0F172A]/70 mb-5">
            Try different search keywords or browse all editorial categories.
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center rounded-[6px] bg-[#00488E] px-4 py-2 text-[13px] font-medium text-[#FFFFFF] hover:bg-[#0F172A] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </section>
    );
  }

  // Filtered / Search view
  if (isFiltered) {
    const headingLabel =
      activeCategory !== "All" ? `${activeCategory} Stories` : "Search Results";

    return (
      <section className="pt-8 sm:pt-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#0F172A]/10 pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#F7A800]" aria-hidden="true" />
            <h2 className="text-[22px] sm:text-[26px] font-semibold text-[#0F172A]">
              {headingLabel}
            </h2>
          </div>

          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-[13px] font-medium text-[#00488E] hover:underline underline-offset-4 cursor-pointer"
            >
              Back to Magazine Front Page
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    );
  }

  // Editorial Magazine Front Page Layout (Three Columns + Category Sections)
  const sourcePosts = allPosts.length > 0 ? allPosts : posts;
  const primaryStory = sourcePosts[0];
  const secondaryStories = sourcePosts.slice(1, 3);

  // Order latest entries cleanly by publication date (falling back to dataset order)
  const latestArticles = [...sourcePosts].sort((a, b) => {
    const timeA = Date.parse(a.date || "");
    const timeB = Date.parse(b.date || "");
    if (!Number.isNaN(timeA) && !Number.isNaN(timeB)) {
      return timeB - timeA;
    }
    return 0;
  });

  // Derive real category sections from existing data categories
  const categoryList = (categories.length > 0
    ? categories
    : [...new Set(sourcePosts.map((item) => item.category))]
  ).filter((cat) => cat && cat !== "All");

  return (
    <div className="pt-8 sm:pt-10 space-y-12 sm:space-y-14">
      {/* =========================================================
          THREE-COLUMN EDITORIAL MAGAZINE FRONT PAGE
         ========================================================= */}
      <section aria-label="Featured editorial stories">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-8">
          {/* COLUMN 1: PRIMARY FEATURED STORY */}
          <div className="md:col-span-7 lg:col-span-5">
            <div className="mb-4 flex items-center gap-2 border-b border-[#0F172A]/10 pb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
                Lead Story
              </span>
            </div>
            <PrimaryFeaturedColumn post={primaryStory} />
          </div>

          {/* COLUMN 2: SECONDARY FEATURED STORIES */}
          <div className="md:col-span-5 lg:col-span-4 md:border-l md:border-[#0F172A]/10 md:pl-7">
            <div className="mb-4 flex items-center gap-2 border-b border-[#0F172A]/10 pb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00488E]" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
                Editor&apos;s Picks
              </span>
            </div>
            <SecondaryStoriesColumn posts={secondaryStories} />
          </div>

          {/* COLUMN 3: LATEST ARTICLES SIDEBAR */}
          <aside
            aria-label="Latest articles"
            className="md:col-span-12 lg:col-span-3 border-t border-[#0F172A]/15 pt-8 lg:border-t-0 lg:pt-0 lg:border-l lg:border-[#0F172A]/10 lg:pl-7"
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#0F172A]/10 pb-2.5">
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0F172A]">
                  Latest Articles
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#0F172A]/10 md:grid-cols-2 md:gap-x-6 md:divide-y-0 lg:grid-cols-1 lg:divide-y">
              {latestArticles.map((article) => (
                <BlogCard key={article.id} post={article} variant="compact" />
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* =========================================================
          CATEGORY-BASED EDITORIAL SECTIONS
         ========================================================= */}
      <div className="space-y-12 sm:space-y-14">
        {categoryList.map((category) => {
          const categoryPosts = sourcePosts.filter(
            (item) => item.category === category
          );
          return (
            <CategoryEditorialSection
              key={category}
              category={category}
              posts={categoryPosts}
              onSelectCategory={onSelectCategory}
            />
          );
        })}
      </div>
    </div>
  );
}
