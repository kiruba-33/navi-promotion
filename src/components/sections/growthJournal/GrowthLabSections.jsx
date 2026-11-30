import React from "react";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  Calendar,
  Clock,
  FlaskConical,
  Search,
  SearchCode,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import FieldNoteCard from "./FieldNoteCard";
import { parseJournalSections, stripInlineMarkdown } from "./journalParser";
import { GrowthMethodologyAbstractSvg } from "../../svg/SiteCommonWaveSvgs";

function extractPreviewText(section) {
  if (!section || !section.blocks || section.blocks.length === 0) return "";
  const firstBlock = section.blocks[0];
  if (firstBlock.type === "p") {
    return stripInlineMarkdown(firstBlock.content);
  }
  if (firstBlock.items && firstBlock.items.length > 0) {
    return stripInlineMarkdown(firstBlock.items[0]);
  }
  return "";
}

export function LabDiscoveryBar({
  categories = [],
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  totalCount,
}) {
  return (
    <section
      aria-label="Growth Lab filters and search"
      className="relative z-20 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 -mt-8 mb-12 sm:mb-14"
    >
      <div className="rounded-[16px] border border-[#0F172A]/10 bg-[#FFFFFF] p-4 sm:p-5 shadow-md">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#00488E] text-[#FFFFFF]"
                      : "bg-[#F1F5F9] text-[#0F172A]/80 hover:bg-[#00488E]/10 hover:text-[#00488E]"
                  }`}
                >
                  {isActive && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#F7A800]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input + Active Log Counter */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3 lg:min-w-[340px]">
            <span className="text-[12px] font-medium text-[#0F172A]/60 whitespace-nowrap">
              {totalCount} {totalCount === 1 ? "experiment log" : "experiment logs"}
            </span>

            <div className="relative w-full lg:w-[270px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00488E]"
                aria-hidden="true"
                focusable="false"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search experiments, metrics..."
                aria-label="Search growth journal entries"
                className="h-10 w-full rounded-[10px] border border-[#0F172A]/12 bg-[#F1F5F9] pl-10 pr-8 text-[13px] font-medium text-[#0F172A] placeholder:text-[#0F172A]/45 transition-colors focus:border-[#00488E] focus:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-[#0F172A]/50 hover:bg-[#0F172A]/10 hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedExperimentSection({ entry }) {
  if (!entry) return null;

  const { introBlocks, sections } = parseJournalSections(entry.content);
  const introText =
    introBlocks.length > 0 ? stripInlineMarkdown(introBlocks[0].content) : entry.summary;

  // Map up to 2 documented case-study highlights from actual content sections
  const observationSection = sections[0];
  const executionSection = sections[sections.length - 1];

  return (
    <section
      aria-labelledby="featured-experiment-heading"
      className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 mb-16 sm:mb-20"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#0F172A]/10 pb-3">
        <div className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#F7A800]" aria-hidden="true" />
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00488E]">
            Featured Experiment
          </span>
        </div>
        <span className="text-[12px] font-medium text-[#0F172A]/60">
          Verified Execution Log
        </span>
      </div>

      <article className="grid grid-cols-1 gap-8 rounded-[16px] border border-[#0F172A]/10 bg-[#FFFFFF] p-5 sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left: Prominent Experiment Image */}
        <div className="lg:col-span-6">
          <Link
            to={`/growth-journal/${entry.id}`}
            className="block overflow-hidden rounded-[18px] bg-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E]"
          >
            <div className="aspect-[16/11] w-full overflow-hidden rounded-[18px]">
              <img
                src={entry.image}
                alt={entry.title}
                decoding="async"
                className="h-full w-full rounded-[18px] object-cover object-center transition-transform duration-500 hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
          </Link>
        </div>

        {/* Right: Structured Lab Breakdown */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
              <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#00488E]">
                {entry.type}
              </span>
            </div>

            {entry.metrics && entry.metrics.length > 0 && (
              <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#00488E]/20 bg-[#F1F5F9] px-3 py-1 text-[12px]">
                <span className="font-semibold text-[#00488E]">{entry.metrics[0].value}</span>
                <span className="text-[#0F172A]/70">{entry.metrics[0].label}</span>
              </div>
            )}
          </div>

          <h2
            id="featured-experiment-heading"
            className="text-[clamp(1.5rem,2.4vw,2.125rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#0F172A] mb-3"
          >
            <Link
              to={`/growth-journal/${entry.id}`}
              className="hover:text-[#00488E] transition-colors"
            >
              {entry.title}
            </Link>
          </h2>

          <p className="text-[15px] leading-[1.65] text-[#0F172A]/80 mb-5">
            {introText}
          </p>

          {/* Actual Content Breakdown (Observation & Outcome) */}
          {(observationSection || executionSection) && (
            <div className="mb-6 grid grid-cols-1 gap-4 rounded-[12px] bg-[#F1F5F9] p-4 sm:grid-cols-2">
              {observationSection && (
                <div>
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00488E]">
                    {observationSection.title}
                  </span>
                  <p className="text-[13px] leading-[1.55] text-[#0F172A]/75 line-clamp-3">
                    {extractPreviewText(observationSection)}
                  </p>
                </div>
              )}

              {executionSection && executionSection !== observationSection && (
                <div>
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#00488E]">
                    {executionSection.title}
                  </span>
                  <p className="text-[13px] leading-[1.55] text-[#0F172A]/75 line-clamp-3">
                    {extractPreviewText(executionSection)}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Metadata & CTA */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-[#0F172A]/10 pt-4">
            <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-medium text-[#0F172A]/65">
              {entry.date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#00488E]" aria-hidden="true" />
                  <span>{entry.date}</span>
                </span>
              )}
              {entry.readingTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#00488E]" aria-hidden="true" />
                  <span>{entry.readingTime}</span>
                </span>
              )}
            </div>

            <Link
              to={`/growth-journal/${entry.id}`}
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#00488E] px-4 py-2.5 text-[13px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#0F172A]"
            >
              <span>Read Experiment</span>
              <ArrowRight className="h-4 w-4 text-[#F7A800]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}

export function LatestFieldNotesSection({
  entries = [],
  heading = "Latest Field Notes",
  eyebrow = "Execution Archive",
  onResetFilters,
}) {
  if (entries.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-[16px] border border-[#0F172A]/10 bg-[#FFFFFF] px-6 py-12 text-center">
          <h2 className="text-[20px] font-semibold text-[#0F172A] mb-2">
            No Journal Entries Found
          </h2>
          <p className="text-[14.5px] text-[#0F172A]/70 mb-5">
            No experiments matched your current filter or search query.
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center rounded-[10px] bg-[#00488E] px-4 py-2 text-[13px] font-medium text-[#FFFFFF] hover:bg-[#0F172A] transition-colors cursor-pointer"
            >
              Show All Field Notes
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="field-notes-heading"
      className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 mb-16 sm:mb-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
            <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#00488E]">
              {eyebrow}
            </span>
          </div>
          <h2
            id="field-notes-heading"
            className="text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[#0F172A]"
          >
            {heading}
          </h2>
        </div>

        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-[13px] font-medium text-[#00488E] hover:underline underline-offset-4 cursor-pointer"
          >
            View All Field Notes
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {entries.map((entry) => (
          <FieldNoteCard key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
}

export function PerformanceInsightsSection({ entries = [] }) {
  const documentedEntries = entries.filter(
    (entry) => entry.metrics && entry.metrics.length > 0
  );

  if (documentedEntries.length === 0) return null;

  return (
    <section
      aria-labelledby="performance-insights-heading"
      className="border-y border-[#0F172A]/10 bg-[#FFFFFF] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#F7A800]" aria-hidden="true" />
            <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#00488E]">
              Documented Outcomes
            </span>
          </div>
          <h2
            id="performance-insights-heading"
            className="text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[#0F172A] mb-3"
          >
            Performance Insights From Logged Experiments
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#0F172A]/75">
            Key observed outcomes recorded directly across published field notes and strategy pivots.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {documentedEntries.map((entry) => (
            <Link
              key={entry.id}
              to={`/growth-journal/${entry.id}`}
              className="group flex flex-col justify-between rounded-[14px] border border-[#0F172A]/10 bg-[#F1F5F9]/75 p-5 transition-colors hover:border-[#00488E]/40 hover:bg-[#FFFFFF]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#00488E]">
                    {entry.type}
                  </span>
                  <Activity className="h-4 w-4 text-[#F7A800]" aria-hidden="true" />
                </div>

                {/* Primary & Secondary Verified Metrics */}
                <div className="mb-3 flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  {entry.metrics.map((metric) => (
                    <div key={metric.label}>
                      <span className="block text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0F172A] group-hover:text-[#00488E] transition-colors">
                        {metric.value}
                      </span>
                      <span className="mt-1 block text-[11.5px] font-medium text-[#0F172A]/65">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>

                <h3 className="text-[15px] font-semibold leading-[1.35] text-[#0F172A] mb-2">
                  {entry.title}
                </h3>
                <p className="text-[13px] leading-[1.55] text-[#0F172A]/70 line-clamp-2">
                  {entry.summary}
                </p>
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 border-t border-[#0F172A]/10 pt-3 text-[12px] font-medium text-[#00488E] group-hover:underline underline-offset-4">
                <span>Inspect Field Note</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const LEARNING_STEPS = [
  {
    step: "01",
    title: "Research",
    icon: SearchCode,
    description:
      "Examine attribution discrepancies, conversion friction, or audience feedback before modifying campaigns.",
  },
  {
    step: "02",
    title: "Experiment",
    icon: FlaskConical,
    description:
      "Test focused adjustments—such as pre-landers, budget shifts, or concise variants—against a clear hypothesis.",
  },
  {
    step: "03",
    title: "Measure",
    icon: BarChart3,
    description:
      "Evaluate changes using grounded conversion and retention signals rather than surface traffic metrics.",
  },
  {
    step: "04",
    title: "Learn",
    icon: BookOpenCheck,
    description:
      "Document verified wins, tactical pivots, and missteps transparently to guide future execution.",
  },
];

export function MethodologySection() {
  return (
    <section
      aria-labelledby="methodology-heading"
      className="relative overflow-hidden py-14 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        <GrowthMethodologyAbstractSvg />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F7A800]" aria-hidden="true" />
              <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#00488E]">
                Learning Framework
              </span>
            </div>
            <h2
              id="methodology-heading"
              className="text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-[#0F172A]"
            >
              How Field Notes Are Structured
            </h2>
          </div>

          <p className="max-w-lg text-[14.5px] leading-[1.6] text-[#0F172A]/75">
            A general iterative learning cycle used to frame observations, hypotheses, measurements, and takeaways across entries.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {LEARNING_STEPS.map((item) => {
            const StepIcon = item.icon;
            return (
              <div
                key={item.step}
                className="flex flex-col rounded-[14px] border border-[#0F172A]/10 bg-[#FFFFFF] p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#F1F5F9] text-[#00488E]">
                    <StepIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="text-[12px] font-semibold tracking-[0.1em] text-[#0F172A]/45">
                    STEP {item.step}
                  </span>
                </div>

                <h3 className="text-[18px] font-semibold text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#0F172A]/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
