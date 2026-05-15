import React from "react";
import { ExternalLink, RefreshCw, FileText } from "lucide-react";
import ArticleCard from "../components/ArticleCard";
import { useDevToArticles } from "../hooks/useDevToArticles";

const ArticlesPage: React.FC = () => {
  const { articles, loading, error } = useDevToArticles("dedawit");

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Articles
            </h1>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl">
              I write about backend engineering, NestJS patterns, and practical
              software development on Dev.to.
            </p>
          </div>
          <a
            href="https://dev.to/dedawit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-gray-300 dark:border-charcoal-600 text-gray-700 dark:text-gray-300 hover:border-accent-500 hover:text-accent-500 px-5 py-2.5 rounded-lg font-medium text-sm transition-colors"
          >
            <FileText size={16} /> View on Dev.to <ExternalLink size={13} />
          </a>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-gray-400">
            <RefreshCw size={28} className="animate-spin text-accent-500" />
            <p className="text-sm">Loading articles from Dev.to…</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
            <p className="text-red-600 dark:text-red-400 font-medium mb-2">
              Failed to load articles
            </p>
            <p className="text-sm text-red-500 dark:text-red-500 mb-4">{error}</p>
            <a
              href="https://dev.to/dedawit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-accent-500 hover:text-accent-600 font-medium"
            >
              Read directly on Dev.to <ExternalLink size={13} />
            </a>
          </div>
        )}

        {!loading && !error && articles.length === 0 && (
          <div className="text-center py-24 text-gray-400 dark:text-gray-500">
            <FileText size={40} className="mx-auto mb-4 opacity-40" />
            <p>No articles found.</p>
          </div>
        )}

        {!loading && !error && articles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticlesPage;
