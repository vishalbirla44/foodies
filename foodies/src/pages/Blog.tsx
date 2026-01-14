import BlogPostCard from '../components/BlogPostCard';
import { blogPosts } from '../data/mockData';

const Blog = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Culinary Blog</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Stories, tips, and insights from our kitchen to yours.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
          {blogPosts.map(post => (
            <BlogPostCard key={post.id} post={post} />
          ))}
          
          {/* Mock additional posts for layout */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">More content coming soon!</h3>
            <p className="text-gray-600">We are cooking up some exciting new articles for you.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
