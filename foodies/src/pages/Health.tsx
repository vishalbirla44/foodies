import { Heart, Activity, Apple, Brain } from 'lucide-react';

const Health = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Health & Wellness</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Understanding nutrition and making better food choices for a healthier, happier life.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Key Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart size={32} />
            </div>
            <h3 className="text-lg font-bold mb-2">Heart Health</h3>
            <p className="text-gray-600 text-sm">Foods that support cardiovascular function and lower cholesterol.</p>
          </div>
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-100 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity size={32} />
            </div>
            <h3 className="text-lg font-bold mb-2">Energy Levels</h3>
            <p className="text-gray-600 text-sm">Balanced meals to maintain steady energy throughout the day.</p>
          </div>
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Apple size={32} />
            </div>
            <h3 className="text-lg font-bold mb-2">Nutrition</h3>
            <p className="text-gray-600 text-sm">Essential vitamins and minerals your body needs to thrive.</p>
          </div>
          <div className="text-center p-6 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-purple-100 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain size={32} />
            </div>
            <h3 className="text-lg font-bold mb-2">Mindful Eating</h3>
            <p className="text-gray-600 text-sm">Developing a healthy relationship with food and hunger cues.</p>
          </div>
        </div>

        {/* Articles Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img 
              src="https://cdn.pixabay.com/photo/2017/09/16/19/21/salad-2756467_1280.jpg" 
              alt="Healthy Salad" 
              className="rounded-2xl shadow-xl w-full object-cover h-96"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">The Power of Plant-Based Eating</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Incorporating more plant-based foods into your diet can have profound effects on your health. 
              From reducing inflammation to improving digestion, vegetables, fruits, legumes, and whole grains 
              are packed with the nutrients your body craves.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              You don't have to go fully vegan to reap the benefits. Try "Meatless Mondays" or simply 
              aim to fill half your plate with vegetables at every meal. Small changes add up to big results over time.
            </p>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
              Read Full Article
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Hydration: The Unsung Hero</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Water is essential for every cell in your body. It regulates temperature, lubricates joints, 
              and helps transport nutrients. Yet, many of us are chronically dehydrated.
            </p>
            <ul className="space-y-3 mb-8 text-gray-600">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                Drink a glass of water first thing in the morning
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                Carry a reusable water bottle with you
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                Eat water-rich foods like cucumber and watermelon
              </li>
            </ul>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Learn More
            </button>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src="https://cdn.pixabay.com/photo/2018/09/23/09/31/smoothie-3697014_1280.jpg" 
              alt="Smoothies and Water" 
              className="rounded-2xl shadow-xl w-full object-cover h-96"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Health;
