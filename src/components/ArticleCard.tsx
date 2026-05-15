import React from "react";
import { ExternalLink, Clock, Heart, MessageCircle, Eye } from "lucide-react";
import { DevToArticle } from "../hooks/useDevToArticles";

interface ArticleCardProps {
  article: DevToArticle;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const published = new Date(article.published_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col bg-white dark:bg-charcoal-900 rounded-xl border border-gray-200 dark:border-charcoal-700 shadow-sm hover:shadow-md hover:border-accent-500/40 transition-all duration-200 overflow-hidden group"
    >
      {article.cover_image && (
        <div className="h-44 overflow-hidden bg-gray-100 dark:bg-charcoal-800">
          <img
            src={article.cover_image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}

      <div className="flex flex-col flex-1 p-5">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {article.tag_list.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-amber-100 dark:bg-amber-900/30 text-accent-600 dark:text-accent-400 px-2 py-0.5 rounded-full font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug mb-2 group-hover:text-accent-500 transition-colors">
          {article.title}
        </h3>

        {article.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex-1 leading-relaxed line-clamp-2">
            {article.description}
          </p>
        )}

        <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 mt-auto">
          <span>{published}</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Clock size={12} /> {article.reading_time_minutes} min
            </span>
            {article.page_views_count > 0 && (
              <span className="flex items-center gap-1">
                <Eye size={12} /> {article.page_views_count.toLocaleString()}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Heart size={12} /> {article.public_reactions_count}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle size={12} /> {article.comments_count}
            </span>
            <ExternalLink size={12} className="text-accent-500" />
          </div>
        </div>
      </div>
    </a>
  );
};

export default ArticleCard;
