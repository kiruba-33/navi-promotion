import React from "react";

/**
 * Splits markdown bold syntax (`**text**`) safely into React nodes without raw HTML injection.
 */
export function renderFormattedText(text) {
  if (!text) return null;
  const segments = text.split(/(\*\*.*?\*\*)/g);
  return segments.map((segment, index) => {
    if (segment.startsWith("**") && segment.endsWith("**")) {
      return React.createElement(
        "strong",
        { key: index, className: "font-semibold text-[#0F172A]" },
        segment.slice(2, -2)
      );
    }
    return segment;
  });
}

/**
 * Removes inline markdown markers for plain-text previews.
 */
export function stripInlineMarkdown(text = "") {
  return text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
}

export function slugifySection(title, index) {
  return `log-section-${index}-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

/**
 * Parses a Growth Journal entry's markdown content into structured case-study sections:
 * intro blocks + named heading sections (`### ...`, `## ...`, or standalone title lines like `The Result`).
 */
export function parseJournalSections(rawContent) {
  if (!rawContent) {
    return { introBlocks: [], sections: [] };
  }

  const lines = rawContent.split("\n");
  const introBlocks = [];
  const sections = [];
  let currentSection = null;
  let paragraphBuffer = [];
  let listType = null;
  let listItems = [];

  const getTargetBlocks = () =>
    currentSection ? currentSection.blocks : introBlocks;

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      const joined = paragraphBuffer.join(" ").trim();
      if (joined) {
        getTargetBlocks().push({ type: "p", content: joined });
      }
      paragraphBuffer = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0 && listType) {
      getTargetBlocks().push({
        type: listType,
        items: listItems,
      });
      listItems = [];
      listType = null;
    }
  };

  const startSection = (title) => {
    flushParagraph();
    flushList();
    currentSection = {
      id: slugifySection(title, sections.length + 1),
      title,
      blocks: [],
    };
    sections.push(currentSection);
  };

  for (let i = 0; i < lines.length; i += 1) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    if (trimmed.startsWith("### ") || trimmed.startsWith("## ") || trimmed.startsWith("# ")) {
      const headingText = trimmed.replace(/^#{1,3}\s+/, "").trim();
      startSection(headingText);
      continue;
    }

    // Handle documented standalone subheadings without hashes (e.g., "The Result")
    if (trimmed === "The Result") {
      startSection(trimmed);
      continue;
    }

    if (/^\d+\.\s/.test(trimmed)) {
      flushParagraph();
      if (listType && listType !== "ol") flushList();
      listType = "ol";
      listItems.push(trimmed.replace(/^\d+\.\s*/, "").trim());
      continue;
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      flushParagraph();
      if (listType && listType !== "ul") flushList();
      listType = "ul";
      listItems.push(trimmed.replace(/^[-*]\s*/, "").trim());
      continue;
    }

    flushList();
    paragraphBuffer.push(trimmed);
  }

  flushParagraph();
  flushList();

  return { introBlocks, sections };
}

/**
 * Maps real section titles into concise case-study stage labels.
 */
export function getCaseStudyStageLabel(sectionTitle = "") {
  const normalized = sectionTitle.toLowerCase();
  if (normalized.includes("observation") || normalized.includes("problem") || normalized.includes("initial")) {
    return "Challenge & Observation";
  }
  if (normalized.includes("hypothesis") || normalized.includes("strategy") || normalized.includes("setup")) {
    return "Strategy & Hypothesis";
  }
  if (normalized.includes("execution") || normalized.includes("pivot") || normalized.includes("correction")) {
    return "Execution & Pivot";
  }
  if (normalized.includes("result") || normalized.includes("feedback")) {
    return "Documented Outcome";
  }
  if (normalized.includes("learning")) {
    return "Key Learnings";
  }
  return "Field Note";
}
