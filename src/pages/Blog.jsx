import { useState } from "react";
import BlogHero from "../components/blog/BlogHero";
import EditorsPick from "../components/blog/EditorsPick";
import BlogKnowledgeBanner from "../components/blog/BlogKnowledgeBanner";
import BlogExploreArticles from "../components/blog/BlogExploreArticles";
import FreshReads from "../components/blog/FreshReads";
import QuickPetTips from "../components/blog/QuickPetTips";
import BlogNewsletter from "../components/blog/BlogNewsletter";
import BlogClosingCTA from "../components/blog/BlogClosingCTA";
import BlogArticleModal from "../components/blog/BlogArticleModal";

export default function Blog() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <>
      <BlogHero />
      <EditorsPick />
      <BlogKnowledgeBanner />
      <BlogExploreArticles onSelectArticle={setSelectedArticle} />
      <FreshReads onSelectArticle={setSelectedArticle} />
      <QuickPetTips />
      {/* <BlogNewsletter /> */}
      <BlogClosingCTA />

      <BlogArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </>
  );
}