import React from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import CTA from "../../components/CTA";
import PostContent from "../../components/sections/blog/PostContent";
import { blogs } from "../../data/blogs";

export default function BlogPostPage() {
  const { id } = useParams();

  const post = blogs.find((item) => item.id === id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F1F5F9] px-5 pt-24">
        <div className="text-center bg-[#FFFFFF] border border-[#0F172A]/10 rounded-[18px] p-10 max-w-md">
          <h1 className="heading-display text-2xl sm:text-3xl text-[#0F172A] font-semibold mb-3">
            Article Not Found
          </h1>
          <p className="body-large text-[#0F172A]/75">
            The article you are looking for does not exist or has been removed.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | Navi Promotions Blog</title>
        <meta
          name="description"
          content={post.excerpt || `${post.title} - Read the full analysis by Navi Promotions.`}
        />
      </Helmet>

      <div className="bg-[#FFFFFF] min-h-screen">
        {/* Main Post Content */}
        <PostContent key={post.id} post={post} />

        {/* Global CTA */}
        <CTA />
      </div>
    </>
  );
}