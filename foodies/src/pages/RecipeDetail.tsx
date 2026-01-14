import { useParams, Link } from 'react-router-dom';
import { recipes } from '../data/mockData';
import { Clock, Users, Flame, ArrowLeft, CheckCircle } from 'lucide-react';

const RecipeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Recipe not found</h2>
        <Link to="/recipes" className="text-orange-600 hover:underline">Back to Recipes</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-16">
      {/* Hero Image */}
      <div className="h-96 w-full relative">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
          <div className="max-w-4xl mx-auto">
            <Link to="/recipes" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
              <ArrowLeft size={20} className="mr-2" /> Back to Recipes
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{recipe.title}</h1>
            <div className="flex flex-wrap gap-2">
              {recipe.tags.map(tag => (
                <span key={tag} className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="bg-white rounded-xl shadow-xl p-8">
          {/* Stats */}
          <div className="flex flex-wrap justify-between border-b border-gray-100 pb-8 mb-8">
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-full">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold">Total Time</p>
                <p className="font-semibold text-gray-900">{parseInt(recipe.prepTime) + parseInt(recipe.cookTime)} mins</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
                <Users size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold">Servings</p>
                <p className="font-semibold text-gray-900">{recipe.servings} people</p>
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="p-2 bg-red-100 text-red-600 rounded-full">
                <Flame size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold">Calories</p>
                <p className="font-semibold text-gray-900">{recipe.calories} kcal</p>
              </div>
            </div>
          </div>

          <p className="text-gray-600 text-lg mb-10 leading-relaxed italic">
            "{recipe.description}"
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Ingredients */}
            <div className="md:col-span-1">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-orange-500 inline-block pb-1">Ingredients</h3>
              <ul className="space-y-4">
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2.5 flex-shrink-0"></div>
                    <span>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-orange-500 inline-block pb-1">Instructions</h3>
              <div className="space-y-8">
                {recipe.instructions.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-gray-700 leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 p-6 bg-green-50 rounded-xl border border-green-100 flex items-center gap-4">
                <CheckCircle className="text-green-600 h-8 w-8" />
                <div>
                  <h4 className="font-bold text-green-800">Bon Appétit!</h4>
                  <p className="text-green-700 text-sm">Enjoy your homemade meal. Don't forget to share a photo!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
