import React from 'react';
import { TrendingUp, Mail, ArrowRight } from 'lucide-react';

const Sidebar: React.FC = () => {
  const [email, setEmail] = React.useState('');

  const trendingTopics = [
    { topic: 'Quantum Computing', count: '1.2k articles' },
    { topic: 'AI Ethics', count: '856 articles' },
    { topic: 'Sustainable Tech', count: '723 articles' },
    { topic: 'Web3 & Blockchain', count: '645 articles' },
    { topic: 'Space Technology', count: '542 articles' },
    { topic: 'Autonomous Vehicles', count: '487 articles' },
    { topic: 'Cybersecurity', count: '398 articles' },
    { topic: 'Biotech Innovation', count: '356 articles' }
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter signup
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <aside className="space-y-8">
      {/* Trending Topics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center space-x-2 mb-6">
          <TrendingUp className="text-orange-500" size={20} />
          <h3 className="text-xl font-bold text-gray-900">Trending Topics</h3>
        </div>
        
        <div className="space-y-4">
          {trendingTopics.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer group"
            >
              <div>
                <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                  {item.topic}
                </h4>
                <p className="text-sm text-gray-500">{item.count}</p>
              </div>
              <ArrowRight className="text-gray-400 group-hover:text-blue-600 transition-colors duration-200" size={16} />
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg shadow-sm p-6 text-white">
        <div className="flex items-center space-x-2 mb-4">
          <Mail size={20} />
          <h3 className="text-xl font-bold">Stay Updated</h3>
        </div>
        
        <p className="text-blue-100 mb-6 leading-relaxed">
          Get the latest tech news, startup insights, and industry analysis delivered to your inbox weekly.
        </p>
        
        <form onSubmit={handleNewsletterSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all duration-200"
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <span>Subscribe Now</span>
            <ArrowRight size={16} />
          </button>
        </form>
        
        <p className="text-xs text-blue-200 mt-4">
          No spam, unsubscribe at any time. We respect your privacy.
        </p>
      </div>

      {/* Quick Links */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Links</h3>
        
        <div className="space-y-3">
          {['Tech Events Calendar', 'Startup Directory', 'Industry Reports', 'Career Hub', 'Developer Resources', 'Podcast Archive'].map((link) => (
            <a
              key={link}
              href="#"
              className="block text-gray-700 hover:text-blue-600 hover:bg-gray-50 px-3 py-2 rounded-lg transition-all duration-200"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;