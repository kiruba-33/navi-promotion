import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import CTA from "../components/CTA";
import { useHeroScrollAnimation } from "../hooks/useHeroScrollAnimation";
import { journalEntries, categories } from "../data/growthJournalData";
import {
  LabDiscoveryBar,
  FeaturedExperimentSection,
  LatestFieldNotesSection,
  PerformanceInsightsSection,
  MethodologySection,
} from "../components/sections/growthJournal/GrowthLabSections";

export default function GrowthJournalPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const { containerRef, yText, opacityHero, scaleImage } = useHeroScrollAnimation();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltered = activeCategory !== "All" || normalizedQuery !== "";

  const filteredEntries = journalEntries.filter((entry) => {
    const matchesFilter =
      activeCategory === "All" || entry.type === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      entry.title.toLowerCase().includes(normalizedQuery) ||
      entry.summary.toLowerCase().includes(normalizedQuery) ||
      entry.type.toLowerCase().includes(normalizedQuery) ||
      (entry.tags &&
        entry.tags.some((t) => t.toLowerCase().includes(normalizedQuery)));
    return matchesFilter && matchesSearch;
  });

  const handleResetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  const featuredEntry = journalEntries[0];
  const remainingEntries = journalEntries.slice(1);

  return (
    <main className="min-h-screen bg-[#F1F5F9] selection:bg-[#00488E] selection:text-white overflow-hidden">
      <Helmet>
        <title>Growth Journal | Navi Promotions - Execution Insights</title>
        <meta
          name="description"
          content="Read Navi Promotions' Growth Journal for real-world execution data, performance strategies, and marketing experiments."
        />
      </Helmet>

      {/* =========================================================
          1. HERO SECTION (Normalized Height & Spacing)
         ========================================================= */}
      <section
        ref={containerRef}
        className="
          relative
          h-[56vh]
          min-h-[460px]
          max-h-[600px]
          w-full
          overflow-hidden
          border-b
          border-white/15
          bg-[#0F172A]
          flex
          items-center
          justify-center
        "
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <motion.img
            style={{ scale: scaleImage }}
            src="/images/hero/abouthero2.webp"
            alt="Growth Journal Background"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
          />

          {/* Subtle Neutral Overlay */}
          <div className="absolute inset-0 bg-black/18" />

          {/* Balanced Center Vignette */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-b
              from-black/25
              via-black/38
              to-black/30
            "
          />
        </div>

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 text-center">
          <motion.div
            style={{
              y: yText,
              opacity: opacityHero,
            }}
          >
            {/* Badge */}
            <div
              className="
                mb-5
                inline-flex
                items-center
                gap-2
                rounded-lg
                border
                border-white/25
                bg-black/35
                backdrop-blur-md
                px-4
                py-1.5
              "
            >
              <Flame className="h-4 w-4 text-[#F7A800]" />
              <span
                className="
                  text-[12px]
                  font-medium
                  uppercase
                  tracking-[0.16em]
                  text-white
                "
              >
                Growth Lab
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
                heading-display
                mb-5
                text-[clamp(2rem,3.6vw,3.125rem)]
                leading-[1.12]
                font-semibold
                text-white
                tracking-[-0.025em]
              "
            >
              Real World Execution
            </h1>

            {/* Description */}
            <p
              className="
                body-large
                mx-auto
                max-w-3xl
                text-[15px]
                sm:text-[17px]
                leading-[1.65]
                text-[#F1F5F9]/90
              "
            >
              Documenting our experiments, data points, and strategic pivots. No
              fluff—just practical experience from the frontlines.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          2. GROWTH LAB DISCOVERY BAR (SEARCH & CATEGORY FILTERS)
         ========================================================= */}
      <LabDiscoveryBar
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={filteredEntries.length}
      />

      {/* =========================================================
          3. FEATURED EXPERIMENT & LATEST FIELD NOTES
         ========================================================= */}
      {!isFiltered ? (
        <>
          <FeaturedExperimentSection entry={featuredEntry} />
          <LatestFieldNotesSection
            entries={remainingEntries}
            heading="Latest Field Notes"
            eyebrow="Execution Archive"
          />
        </>
      ) : (
        <LatestFieldNotesSection
          entries={filteredEntries}
          heading={
            activeCategory !== "All"
              ? `${activeCategory} Logs`
              : "Filtered Field Notes"
          }
          eyebrow="Filtered Results"
          onResetFilters={handleResetFilters}
        />
      )}

      {/* =========================================================
          4. PERFORMANCE INSIGHTS (DOCUMENTED METRICS ONLY)
         ========================================================= */}
      <PerformanceInsightsSection entries={journalEntries} />

      {/* =========================================================
          5. EXPERIMENTATION LEARNING FRAMEWORK
         ========================================================= */}
      <MethodologySection />

      {/* Global CTA */}
      <CTA />
    </main>
  );
}