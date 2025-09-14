import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import ProtectedRoute from './components/ProtectedRoute';
import Header from './components/Header';
import Carousel from './components/Carousel';
import ArticleGrid from './components/ArticleGrid';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import AdminDashboard from './components/admin/AdminDashboard';
import LoginForm from './components/admin/LoginForm';

const HomePage: React.FC = () => {
  return (
    <>
      <Header />
      <Carousel />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Latest Tech News</h2>
              <p className="text-gray-600">Stay informed with the most recent developments in technology</p>
            </div>
            <ArticleGrid />
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Sidebar />
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
};

const LoginPage: React.FC = () => {
  const { login, isAuthenticated } = useAuth();

  const handleLoginSuccess = () => {
    // Redirect to admin dashboard after successful login
    window.location.href = '/admin';
  };

  // If already authenticated, redirect to admin
  React.useEffect(() => {
    if (isAuthenticated) {
      window.location.href = '/admin';
    }
  }, [isAuthenticated]);

  return <LoginForm onLogin={login} onLoginSuccess={handleLoginSuccess} />;
};

const AdminRoute: React.FC = () => {
  return (
    <ProtectedRoute fallback={<LoginPage />}>
      <AdminDashboard />
    </ProtectedRoute>
  );
};


function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminRoute />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;