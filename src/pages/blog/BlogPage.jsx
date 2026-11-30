import React, { useState } from "react";
import { Helmet } from "react-helmet-async";

import BlogHero from "../../components/sections/blog/BlogHero";
import BlogSearch from "../../components/sections/blog/BlogSearch";
import BlogGrid from "../../components/sections/blog/BlogGrid";
import { useHeroScrollAnimation } from "../../hooks/useHeroScrollAnimation";

import {
  blogs,
  blogCategories,
} from "../../data/blogs";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { containerRef, yText, opacityHero, scaleImage } = useHeroScrollAnimation();

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltered = activeCategory !== "All" || normalizedQuery !== "";

  const filteredPosts = blogs.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;

    const matchesSearch =
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery) ||
      (post.tags &&
        post.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery)));

    return matchesCategory && matchesSearch;
  });

  const handleResetFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <>
      <Helmet>
        <title>Blog | Navi Promotions</title>
        <meta
          name="description"
          content="Latest digital marketing, branding and growth insights from Navi Promotions."
        />
      </Helmet>

      <div className="bg-[#FFFFFF] min-h-screen">
        <BlogHero
          categories={blogCategories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          containerRef={containerRef}
          yText={yText}
          opacityHero={opacityHero}
          scaleImage={scaleImage}
        />

        <BlogSearch
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div
          className="
            mx-auto
            max-w-7xl
            px-5
            sm:px-6
            lg:px-8
            pb-16
            sm:pb-20
            lg:pb-24
          "
        >
          <BlogGrid
            posts={filteredPosts}
            allPosts={blogs}
            categories={blogCategories}
            isFiltered={isFiltered}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onResetFilters={handleResetFilters}
          />
        </div>
      </div>
    </>
  );
}