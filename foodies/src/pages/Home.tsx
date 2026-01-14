import { ArrowRight, ChefHat, Heart, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import BlogPostCard from '../components/BlogPostCard';
import { recipes, blogPosts } from '../data/mockData';

const Home = () => {
  const featuredRecipes = recipes.slice(0, 3);
  const latestPosts = blogPosts.slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://cdn.pixabay.com/photo/2016/10/27/22/11/spread-1776657_1280.jpg" 
            alt="Food spread" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Discover the Art of <span className="text-orange-500">Healthy Cooking</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10">
            Explore delicious recipes, nutrition tips, and culinary inspiration for a better lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/recipes" 
              className="px-8 py-3 bg-orange-500 text-white rounded-full font-bold text-lg hover:bg-orange-600 transition-colors shadow-lg hover:shadow-orange-500/30"
            >
              Browse Recipes
            </Link>
            <Link 
              to="/health" 
              className="px-8 py-3 bg-white text-gray-900 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Health Tips
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-orange-50 hover:bg-orange-100 transition-colors">
              <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ChefHat size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Easy Recipes</h3>
              <p className="text-gray-600">Simple, step-by-step instructions for delicious meals anyone can master.</p>
            </div>
            <div className="p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Health Focused</h3>
              <p className="text-gray-600">Nutritious ingredients and balanced meals to fuel your body right.</p>
            </div>
            <div className="p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Lifestyle Blog</h3>
              <p className="text-gray-600">Tips, tricks, and stories about food culture and healthy living.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Recipes</h2>
              <p className="text-gray-600 mt-2">Our most popular dishes this week</p>
            </div>
            <Link to="/recipes" className="hidden md:flex items-center text-orange-600 font-medium hover:text-orange-700">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/recipes" className="inline-flex items-center text-orange-600 font-medium hover:text-orange-700">
              View All Recipes <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">From The Blog</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Read our latest articles on nutrition, cooking techniques, and food culture.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {latestPosts.map(post => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Culinary Community</h2>
          <p className="text-orange-100 mb-8 text-lg">Get weekly recipes, health tips, and exclusive content delivered straight to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-6 py-3 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-300 w-full"
            />
            <button 
              type="submit" 
              className="px-8 py-3 bg-gray-900 text-white rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
