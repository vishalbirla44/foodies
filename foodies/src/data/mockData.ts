export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  calories: number;
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
}

export const recipes: Recipe[] = [
  {
    id: '1',
    title: 'Fresh Summer Berry Salad',
    description: 'A refreshing mix of seasonal berries and greens, perfect for a light lunch.',
    image: 'https://cdn.pixabay.com/photo/2017/09/16/19/21/salad-2756467_640.jpg',
    prepTime: '10 mins',
    cookTime: '0 mins',
    servings: 2,
    calories: 150,
    ingredients: [
      '2 cups mixed greens',
      '1 cup strawberries, sliced',
      '1/2 cup blueberries',
      '1/4 cup walnuts',
      'Balsamic vinaigrette'
    ],
    instructions: [
      'Wash and dry the mixed greens.',
      'Slice the strawberries.',
      'Toss greens, berries, and walnuts in a large bowl.',
      'Drizzle with balsamic vinaigrette just before serving.'
    ],
    tags: ['Healthy', 'Vegetarian', 'Gluten-Free']
  },
  {
    id: '2',
    title: 'Classic Chocolate Cake',
    description: 'Rich, moist, and decadent chocolate cake for any celebration.',
    image: 'https://cdn.pixabay.com/photo/2017/01/11/11/33/cake-1971552_640.jpg',
    prepTime: '20 mins',
    cookTime: '35 mins',
    servings: 8,
    calories: 450,
    ingredients: [
      '2 cups all-purpose flour',
      '2 cups sugar',
      '3/4 cup cocoa powder',
      '2 eggs',
      '1 cup milk',
      '1/2 cup vegetable oil'
    ],
    instructions: [
      'Preheat oven to 350°F (175°C).',
      'Mix dry ingredients in a bowl.',
      'Add wet ingredients and mix until smooth.',
      'Pour into greased pans and bake for 30-35 minutes.',
      'Let cool before frosting.'
    ],
    tags: ['Dessert', 'Baking', 'Chocolate']
  },
  {
    id: '3',
    title: 'Homemade Spaghetti Carbonara',
    description: 'A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.',
    image: 'https://cdn.pixabay.com/photo/2021/09/20/06/55/spaghetti-6639970_640.jpg',
    prepTime: '15 mins',
    cookTime: '15 mins',
    servings: 4,
    calories: 600,
    ingredients: [
      '400g spaghetti',
      '150g pancetta or guanciale',
      '4 large eggs',
      '100g Pecorino Romano cheese',
      'Black pepper'
    ],
    instructions: [
      'Boil water for pasta.',
      'Fry pancetta until crisp.',
      'Whisk eggs and cheese together.',
      'Cook pasta until al dente.',
      'Toss hot pasta with egg mixture and pancetta quickly to create a creamy sauce.'
    ],
    tags: ['Italian', 'Dinner', 'Pasta']
  },
  {
    id: '4',
    title: 'Avocado Toast with Poached Egg',
    description: 'The ultimate healthy breakfast or brunch option.',
    image: 'https://cdn.pixabay.com/photo/2015/03/21/18/04/peanut-butter-684021_640.jpg', // Using a toast image
    prepTime: '5 mins',
    cookTime: '5 mins',
    servings: 1,
    calories: 320,
    ingredients: [
      '1 slice sourdough bread',
      '1/2 ripe avocado',
      '1 egg',
      'Chili flakes',
      'Salt and pepper'
    ],
    instructions: [
      'Toast the bread.',
      'Mash the avocado with salt and pepper.',
      'Poach the egg in simmering water.',
      'Spread avocado on toast and top with egg and chili flakes.'
    ],
    tags: ['Breakfast', 'Healthy', 'Quick']
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '10 Tips for Healthier Eating',
    excerpt: 'Small changes can make a big difference in your diet and overall health.',
    content: 'Eating healthy doesn\'t have to be complicated. Start by incorporating more whole foods, drinking plenty of water, and reducing processed sugars. Meal planning can also help you stay on track...',
    image: 'https://cdn.pixabay.com/photo/2017/05/11/19/44/fresh-fruits-2305192_640.jpg',
    author: 'Jane Doe',
    date: '2023-10-15',
    category: 'Health'
  },
  {
    id: '2',
    title: 'The Art of Sourdough Baking',
    excerpt: 'Learn the secrets to making the perfect loaf of sourdough bread at home.',
    content: 'Sourdough baking is a rewarding hobby that requires patience and practice. It starts with a healthy starter. Feed your starter regularly and pay attention to fermentation times...',
    image: 'https://cdn.pixabay.com/photo/2016/11/29/08/24/bakery-1868396_640.jpg',
    author: 'John Smith',
    date: '2023-10-20',
    category: 'Baking'
  },
  {
    id: '3',
    title: 'Why Hydration is Key',
    excerpt: 'Understanding the importance of water for your body\'s functions.',
    content: 'Water is essential for life. It helps regulate body temperature, keep joints lubricated, and deliver nutrients to cells. Aim for at least 8 glasses a day...',
    image: 'https://cdn.pixabay.com/photo/2018/09/23/09/31/smoothie-3697014_640.jpg',
    author: 'Dr. Wellness',
    date: '2023-10-25',
    category: 'Health'
  }
];
