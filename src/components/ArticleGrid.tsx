import React from 'react';
import { Clock, User } from 'lucide-react';
import { useArticles } from '../hooks/useArticles';

const ArticleGrid: React.FC = () => {
  const { getPublishedArticles } = useArticles();
  const articles = getPublishedArticles();

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Reviews': 'bg-orange-100 text-orange-700',
      'Startups': 'bg-green-100 text-green-700',
      'AI & Robotics': 'bg-purple-100 text-purple-700',
      'Tech News': 'bg-blue-100 text-blue-700',
      'Opinion': 'bg-yellow-100 text-yellow-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const getTimeAgo = (dateString: string) => {
    const now = new Date();
    const publishedDate = new Date(dateString);
    const diffInHours = Math.floor((now.getTime() - publishedDate.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    
    return publishedDate.toLocaleDateString();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        <article
          key={article.id}
          className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group cursor-pointer"
        >
          <div className="relative overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-3 left-3">
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(article.category)}`}>
                {article.category}
              </span>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
              {article.title}
            </h3>
            
            <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
              {article.summary}
            </p>
            
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <User size={14} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={14} />
                <span>{getTimeAgo(article.publishedAt)}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ArticleGrid;