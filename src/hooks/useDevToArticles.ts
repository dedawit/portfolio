import { useEffect, useState } from "react";

export interface DevToArticle {
  id: number;
  title: string;
  description: string;
  url: string;
  cover_image: string | null;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[];
  public_reactions_count: number;
  comments_count: number;
  page_views_count: number;
}

interface UseDevToArticlesResult {
  articles: DevToArticle[];
  loading: boolean;
  error: string | null;
}

export const useDevToArticles = (username: string): UseDevToArticlesResult => {
  const [articles, setArticles] = useState<DevToArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `https://dev.to/api/articles?username=${username}&per_page=20`,
        );
        if (!res.ok) throw new Error("Failed to fetch articles");
        const data: DevToArticle[] = await res.json();
        console.log("articles", data);
        setArticles(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [username]);

  return { articles, loading, error };
};
