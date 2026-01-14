import { Calendar, User } from 'lucide-react';
import { BlogPost } from '../data/mockData';
import { Link } from 'react-router-dom';

interface BlogPostCardProps {
  post: BlogPost;
}

const BlogPostCard = ({ post }: BlogPostCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="md:flex">
        <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
          <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 md:w-2/3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-orange-500 font-medium mb-2">
              <span className="uppercase tracking-wider">{post.category}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
          </div>
          
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <User size={14} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>{post.date}</span>
              </div>
            </div>
            <Link to="/blog" className="text-orange-600 text-sm font-medium hover:text-orange-700">
              Read More →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostCard;
