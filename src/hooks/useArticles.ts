import { useState, useEffect } from 'react';
import { Article, ArticleFormData } from '../types/Article';

// Mock data storage - in a real app, this would connect to a backend
const STORAGE_KEY = 'primetech_articles';

const defaultArticles: Article[] = [
  {
    id: '1',
    title: "Apple's M4 Chip Sets New Performance Standards",
    summary: "The latest Apple Silicon delivers unprecedented performance per watt, revolutionizing laptop computing with advanced neural processing capabilities.",
    content: "Apple's latest M4 chip represents a significant leap forward in mobile computing performance...",
    image: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Sarah Chen",
    category: "Reviews",
    publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    status: 'published',
    tags: ['Apple', 'M4 Chip', 'Performance']
  },
  {
    id: '2',
    title: "Startup Spotlight: EcoFlow's Portable Power Revolution",
    summary: "This innovative company is transforming outdoor adventures and emergency preparedness with cutting-edge battery technology.",
    content: "EcoFlow has emerged as a leader in portable power solutions...",
    image: "https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: "Mike Rodriguez",
    category: "Startups",
    publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    status: 'published',
    tags: ['Startup', 'Battery', 'Clean Energy']
  }
];

export const useArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setArticles(JSON.parse(stored));
    } else {
      setArticles(defaultArticles);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultArticles));
    }
    setLoading(false);
  }, []);

  const saveArticles = (newArticles: Article[]) => {
    setArticles(newArticles);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newArticles));
  };

  const addArticle = (articleData: ArticleFormData): Article => {
    const newArticle: Article = {
      ...articleData,
      id: Date.now().toString(),
      publishedAt: new Date().toISOString(),
    };
    
    const updatedArticles = [newArticle, ...articles];
    saveArticles(updatedArticles);
    return newArticle;
  };

  const updateArticle = (id: string, articleData: ArticleFormData): Article | null => {
    const articleIndex = articles.findIndex(a => a.id === id);
    if (articleIndex === -1) return null;

    const updatedArticle: Article = {
      ...articles[articleIndex],
      ...articleData,
    };

    const updatedArticles = [...articles];
    updatedArticles[articleIndex] = updatedArticle;
    saveArticles(updatedArticles);
    return updatedArticle;
  };

  const deleteArticle = (id: string): boolean => {
    const updatedArticles = articles.filter(a => a.id !== id);
    if (updatedArticles.length === articles.length) return false;
    
    saveArticles(updatedArticles);
    return true;
  };

  const getArticleById = (id: string): Article | null => {
    return articles.find(a => a.id === id) || null;
  };

  const getPublishedArticles = (): Article[] => {
    return articles.filter(a => a.status === 'published');
  };

  return {
    articles,
    loading,
    addArticle,
    updateArticle,
    deleteArticle,
    getArticleById,
    getPublishedArticles,
  };
};