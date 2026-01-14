import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">CulinaryVibe</h3>
            <p className="text-gray-400 text-sm">
              Discover the joy of cooking with our curated recipes, health tips, and culinary adventures.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="/recipes" className="hover:text-orange-500 transition-colors">Recipes</a></li>
              <li><a href="/health" className="hover:text-orange-500 transition-colors">Health</a></li>
              <li><a href="/blog" className="hover:text-orange-500 transition-colors">Blog</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Breakfast</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Vegan</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Desserts</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Quick Meals</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Twitter size={20} /></a>
            </div>
            <div className="flex items-center text-gray-400 text-sm">
              <Mail size={16} className="mr-2" />
              <span>hello@culinaryvibe.com</span>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} CulinaryVibe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
