import React, { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  Zap,
  Target,
  Activity,
  Flame,
  CheckCircle2,
  Check,
  ArrowUpRight,
} from "lucide-react";

import CTA from "../components/CTA";
import { useHeroScrollAnimation } from "../hooks/useHeroScrollAnimation";
import { journalEntries } from "../data/growthJournalData";
import BookStrategyModal from "../components/ui/BookStrategyModal";
import FieldNoteCard from "../components/sections/growthJournal/FieldNoteCard";
import {
  parseJournalSections,
  getCaseStudyStageLabel,
  renderFormattedText,
} from "../components/sections/growthJournal/journalParser";

function JournalHeroSection({ entry }) {
  const { containerRef, yText, opacityHero, scaleImage } = useHeroScrollAnimation({
    yDesktop: 140,
    yMobile: 60,
    fadeEnd: 0.75,
  });

  return (
    <>
      {/* =========================================================
          1. HEADER & ARTICLE HERO
         ========================================================= */}
      <section ref={containerRef} className="pt-28 pb-10 sm:pt-32 sm:pb-12 bg-white border-b border-slate-200/80 overflow-hidden">
        <motion.div style={{ y: yText, opacity: opacityHero }} className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          {/* Back Navigation Breadcrumb */}
          <div className="mb-8">
            <Link
              to="/growth-journal"
              className="
                inline-flex
                items-center
                gap-2
                rounded-[10px]
                bg-[#F1F5F9]
                hover:bg-[#00488E]
                text-[#00488E]
                hover:text-white
                px-4
                py-2
                text-[13px]
                font-medium
                transition-all
              "
            >
              <ArrowLeft size={14} />
              <span>Back to Growth Journal</span>
            </Link>
          </div>

          {/* Badges & Meta Row */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-lg
                bg-[#F1F5F9]
                border
                border-[#00488E]/20
                px-3.5
                py-1.5
                text-[12px]
                font-medium
                uppercase
                tracking-wider
                text-[#00488E]
              "
            >
              <Flame size={13} className="text-[#00488E]" />
              {entry.type}
            </span>

            <div className="flex items-center gap-2 text-[#0F172A]/65 text-xs font-medium">
              <Calendar size={14} className="text-[#00488E]" />
              <span>{entry.date}</span>
            </div>

            <span className="w-1 h-1 rounded-full bg-slate-300" />

            <div className="flex items-center gap-2 text-[#0F172A]/65 text-xs font-medium">
              <Clock size={14} className="text-[#00488E]" />
              <span>{entry.readingTime}</span>
            </div>

            <span className="w-1 h-1 rounded-full bg-slate-300" />

            <span className="text-[11px] font-medium uppercase tracking-wider text-[#00488E] bg-[#F1F5F9] px-2.5 py-1 rounded-md border border-[#00488E]/20">
              Verified Data
            </span>
          </div>

          {/* Title */}
          <h1
            className="
              heading-display
              text-[clamp(1.875rem,3.4vw,3rem)]
              font-semibold
              text-[#0F172A]
              leading-[1.15]
              tracking-[-0.025em]
              mb-8
              max-w-5xl
            "
          >
            {entry.title}
          </h1>

          {/* Verified Metrics Highlight Bar */}
          {entry.metrics && entry.metrics.length > 0 && (
            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200/70">
              {entry.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="
                    flex
                    items-center
                    gap-4
                    rounded-2xl
                    bg-[#F1F5F9]
                    border
                    border-slate-200/80
                    p-4
                    pr-6
                    shadow-2xs
                  "
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-[#00488E]/20 flex items-center justify-center text-[#00488E]">
                    <Activity size={20} />
                  </div>
                  <div>
                    <span className="text-[24px] sm:text-[28px] font-semibold text-[#00488E] block leading-tight">
                      {metric.value}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#0F172A]/65">
                      {metric.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* =========================================================
          2. FEATURED HERO IMAGE PRESENTATION
         ========================================================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 mb-12 sm:mb-16">
        <div
          className="
            relative
            overflow-hidden
            rounded-2xl
            shadow-xl
            border
            border-slate-200
            aspect-[21/9]
            sm:h-[440px]
            lg:h-[500px]
            bg-[#0F172A]
          "
        >
          <motion.img
            style={{ scale: scaleImage }}
            src={entry.image}
            alt={entry.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

          {/* Image Tagline */}
          <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 text-white z-10 max-w-xl">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#F7A800] bg-black/50 border border-white/20 px-3 py-1 rounded-lg backdrop-blur-md mb-2 inline-block">
              Case Experiment
            </span>
            <p className="text-sm sm:text-base font-medium text-[#F1F5F9] drop-shadow-md">
              {entry.summary}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default function GrowthJournalDetailPage() {
  const { id } = useParams();
  const entry = journalEntries.find((e) => e.id === id);
  const [copied, setCopied] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  const otherEntries = useMemo(
    () => journalEntries.filter((e) => e.id !== id).slice(0, 3),
    [id]
  );

  const parsedContent = useMemo(
    () => parseJournalSections(entry?.content),
    [entry?.content]
  );

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  if (!entry) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#F1F5F9] px-4">
        <div className="text-center bg-white p-10 rounded-2xl border border-slate-200 shadow-sm max-w-md">
          <h1 className="heading-display text-2xl sm:text-3xl text-[#0F172A] font-semibold mb-3">
            Entry Not Found
          </h1>
          <p className="body-normal text-[#0F172A]/70 mb-6">
            The growth journal log you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/growth-journal"
            className="inline-flex items-center gap-2 rounded-[10px] bg-[#00488E] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#F7A800] hover:text-[#00488E] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Journal</span>
          </Link>
        </div>
      </main>
    );
  }

  const { introBlocks, sections } = parsedContent;

  return (
    <main className="min-h-screen bg-[#F1F5F9] selection:bg-[#00488E] selection:text-white font-sans">
      <Helmet>
        <title>{entry.title} | Navi Growth Journal</title>
        <meta name="description" content={entry.summary} />
      </Helmet>

      <JournalHeroSection entry={entry} />

      {/* =========================================================
          3. CASE-STUDY STRUCTURED READING LAYOUT
         ========================================================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Case-Study Reading Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Overview Block */}
            <div className="rounded-[16px] bg-[#FFFFFF] border border-[#0F172A]/10 border-l-4 border-l-[#F7A800] p-6 sm:p-8">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#00488E] block mb-2.5">
                Overview &amp; Context
              </span>
              <p className="text-[16px] sm:text-[18px] font-medium text-[#0F172A] leading-[1.6] max-w-[65ch]">
                {entry.summary}
              </p>

              {introBlocks.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#0F172A]/10 space-y-4 max-w-[65ch]">
                  {introBlocks.map((block, idx) => (
                    <p
                      key={idx}
                      className="text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#0F172A]/80"
                    >
                      {renderFormattedText(block.content)}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Structured Case Study Breakdown Sections */}
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 rounded-[16px] bg-[#FFFFFF] border border-[#0F172A]/10 p-6 sm:p-8"
              >
                <div className="mb-5 pb-4 border-b border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#F7A800]" aria-hidden="true" />
                    <h2 className="heading-section text-[21px] sm:text-[25px] font-semibold text-[#0F172A] leading-[1.25] tracking-[-0.015em]">
                      {section.title}
                    </h2>
                  </div>

                  <span className="rounded-[8px] bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[#00488E]">
                    {getCaseStudyStageLabel(section.title)}
                  </span>
                </div>

                <div className="space-y-5 max-w-[65ch]">
                  {section.blocks.map((block, blockIdx) => {
                    if (block.type === "ol") {
                      return (
                        <ol key={blockIdx} className="space-y-3">
                          {block.items.map((itemText, itemIdx) => (
                            <li
                              key={itemIdx}
                              className="flex items-start gap-3.5 rounded-[12px] bg-[#F1F5F9]/75 p-4"
                            >
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#00488E] text-[12px] font-semibold text-[#FFFFFF]">
                                {itemIdx + 1}
                              </span>
                              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#0F172A]/85">
                                {renderFormattedText(itemText)}
                              </p>
                            </li>
                          ))}
                        </ol>
                      );
                    }

                    if (block.type === "ul") {
                      return (
                        <ul key={blockIdx} className="space-y-3 pl-1">
                          {block.items.map((itemText, itemIdx) => (
                            <li key={itemIdx} className="flex items-start gap-3">
                              <CheckCircle2
                                size={17}
                                className="text-[#00488E] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#0F172A]/85">
                                {renderFormattedText(itemText)}
                              </p>
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    return (
                      <p
                        key={blockIdx}
                        className="text-[15.5px] sm:text-[17px] leading-[1.72] text-[#0F172A]/85 font-normal"
                      >
                        {renderFormattedText(block.content)}
                      </p>
                    );
                  })}
                </div>
              </section>
            ))}

            {/* Tags Strip */}
            {entry.tags && entry.tags.length > 0 && (
              <div className="rounded-[16px] bg-[#FFFFFF] border border-[#0F172A]/10 p-6">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#0F172A]/55 block mb-3">
                  Experiment Taxonomy
                </span>
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[8px] border border-[#0F172A]/10 bg-[#F1F5F9] px-3 py-1.5 text-[12px] font-medium text-[#00488E]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actionable Strategy Callout */}
            <div className="rounded-[16px] bg-[#00488E] text-[#FFFFFF] p-6 sm:p-8">
              <span className="inline-block rounded-[8px] bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#F7A800] mb-3">
                Actionable Strategy
              </span>
              <h3 className="heading-section text-[22px] sm:text-[26px] font-semibold leading-[1.25] text-[#FFFFFF] mb-3">
                Want to apply this strategy to your brand?
              </h3>
              <p className="text-[#F1F5F9]/85 text-[14px] sm:text-[15px] leading-[1.6] max-w-xl mb-5">
                Partner with Navi Promotions to analyze performance bottlenecks and plan structured marketing experiments.
              </p>
              <button
                type="button"
                onClick={() => setIsBookModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#F7A800] hover:bg-[#FFFFFF] text-[#00488E] px-5 py-2.5 text-[14px] font-semibold transition-colors cursor-pointer"
              >
                <span>Book Strategy Call</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Sticky Analytical Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              {/* Case-Study Section Navigation */}
              {sections.length > 0 && (
                <div className="rounded-[16px] bg-[#FFFFFF] border border-[#0F172A]/10 p-6">
                  <div className="mb-3.5 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
                    <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#0F172A]/60">
                      Case Study Breakdown
                    </h4>
                  </div>
                  <nav aria-label="Experiment sections">
                    <ul className="space-y-2.5">
                      {sections.map((section) => (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            className="flex items-center justify-between gap-2 text-[13.5px] font-medium text-[#0F172A]/75 hover:text-[#00488E] transition-colors"
                          >
                            <span>{section.title}</span>
                            <span className="text-[11px] text-[#0F172A]/45">
                              {getCaseStudyStageLabel(section.title).split(" ")[0]}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}

              {/* The Lab Protocol Card */}
              <div className="rounded-[16px] bg-[#00488E] text-[#FFFFFF] p-6 relative overflow-hidden">
                <Zap className="absolute -bottom-6 -right-6 w-28 h-28 text-white/5" aria-hidden="true" />
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-[#F7A800]" aria-hidden="true" />
                    <h3 className="text-[17px] font-semibold text-[#FFFFFF]">
                      Growth Lab Notes
                    </h3>
                  </div>

                  <p className="text-[13px] text-[#F1F5F9]/85 leading-[1.6]">
                    Logged from practical campaign observations, funnel adjustments, and recorded execution outcomes.
                  </p>

                  <div className="space-y-2.5 pt-1 text-[12px] text-[#F1F5F9]/90">
                    <div className="flex items-center gap-2.5">
                      <Activity size={14} className="text-[#F7A800] shrink-0" aria-hidden="true" />
                      <span>Observed Funnel Signals</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Target size={14} className="text-[#F7A800] shrink-0" aria-hidden="true" />
                      <span>Documented Outcomes</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 size={14} className="text-[#F7A800] shrink-0" aria-hidden="true" />
                      <span>Practical Field Takeaways</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Share Experiment */}
              <div className="rounded-[16px] bg-[#FFFFFF] border border-[#0F172A]/10 p-6">
                <h4 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#0F172A]/55 mb-3.5">
                  Share Experiment
                </h4>
                <button
                  type="button"
                  onClick={handleShare}
                  className="w-full inline-flex items-center justify-center gap-2 h-10 rounded-[10px] bg-[#F1F5F9] hover:bg-[#00488E] text-[#00488E] hover:text-[#FFFFFF] text-[13.5px] font-medium transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-[#F7A800]" aria-hidden="true" />
                      <span>Link Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 size={15} aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* =========================================================
          4. RELATED FIELD NOTES GRID
         ========================================================= */}
      {otherEntries.length > 0 && (
        <section
          aria-labelledby="related-field-notes-heading"
          className="border-t border-[#0F172A]/10 bg-[#FFFFFF] py-14 sm:py-16"
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F7A800]" aria-hidden="true" />
                  <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#00488E]">
                    Continue Exploring
                  </span>
                </div>
                <h2
                  id="related-field-notes-heading"
                  className="heading-section text-[22px] sm:text-[28px] font-semibold text-[#0F172A]"
                >
                  Related Field Notes
                </h2>
              </div>

              <Link
                to="/growth-journal"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#00488E] hover:underline underline-offset-4"
              >
                <span>All Growth Lab Logs</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherEntries.map((other) => (
                <FieldNoteCard key={other.id} entry={other} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Global CTA */}
      <CTA />

      {/* Strategy Modal */}
      <BookStrategyModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
      />
    </main>
  );
}