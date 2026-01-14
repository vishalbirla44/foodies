import { Clock, Users, Flame } from 'lucide-react';
import { Recipe } from '../data/mockData';
import { Link } from 'react-router-dom';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard = ({ recipe }: RecipeCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-2 right-2 flex gap-1">
          {recipe.tags.slice(0, 2).map(tag => (
            <span key={tag} className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1">{recipe.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">{recipe.description}</p>
        
        <div className="flex items-center justify-between text-gray-500 text-xs mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>{parseInt(recipe.prepTime) + parseInt(recipe.cookTime)} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} />
            <span>{recipe.servings} ppl</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame size={14} />
            <span>{recipe.calories} cal</span>
          </div>
        </div>
        
        <Link 
          to={`/recipes/${recipe.id}`}
          className="mt-4 w-full block text-center bg-gray-50 text-orange-600 font-medium py-2 rounded-lg hover:bg-orange-50 transition-colors"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
};

export default RecipeCard;
