import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useArticles } from '../hooks/useArticles';

const Carousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const { getPublishedArticles } = useArticles();
  const publishedArticles = getPublishedArticles();

  // Use the latest 4 published articles for the carousel
  const featuredNews = publishedArticles.slice(0, 4);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredNews.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredNews.length) % featuredNews.length);
  };

  React.useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  if (featuredNews.length === 0) {
    return (
      <div className="relative bg-gray-900 text-white overflow-hidden">
        <div className="relative h-96 md:h-[500px] flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Welcome to Prime Tech</h2>
            <p className="text-xl text-gray-300">Your latest tech news will appear here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-gray-900 text-white overflow-hidden">
      <div className="relative h-96 md:h-[500px]">
        {featuredNews.map((news, index) => (
          <div
            key={news.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${news.image})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-50"></div>
            </div>
            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h2 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
                    {news.title}
                  </h2>
                  <p className="text-lg md:text-xl text-gray-200 mb-6 leading-relaxed">
                    {news.summary}
                  </p>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200">
                    Read Full Story
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition-all duration-200"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition-all duration-200"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {featuredNews.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;