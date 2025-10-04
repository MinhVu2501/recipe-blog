export const recipes = [
  {
    id: 'classic-margherita-pizza',
    title: 'Classic Margherita Pizza',
    description: 'Crisp crust, fresh mozzarella, basil, and a bright tomato sauce.',
    cuisine: 'Italian',
    categories: ['Vegetarian', 'Mains'],
    image: '/img/pizza.jpg',
    prepMinutes: 20,
    cookMinutes: 15,
    servings: 2,
    nutrition: { calories: 420, protein: 18, carbs: 52, fat: 16 },
    ingredients: [
      '1 pizza dough',
      '1/2 cup pizza sauce',
      '150 g fresh mozzarella',
      'Fresh basil leaves',
      '1 tbsp olive oil',
      'Salt and pepper'
    ],
    steps: [
      'Preheat oven to 260°C/500°F with a stone or steel.',
      'Stretch dough, top with sauce and torn mozzarella.',
      'Bake 6–8 minutes until blistered; finish with basil and oil.'
    ]
  },
  {
    id: 'spicy-tofu-tacos',
    title: 'Spicy Tofu Tacos',
    description: 'Crispy tofu with chipotle slaw and avocado on warm tortillas.',
    cuisine: 'Mexican',
    categories: ['Vegan', 'Mains'],
    image: '/img/tacos.jpg',
    prepMinutes: 15,
    cookMinutes: 15,
    servings: 4,
    nutrition: { calories: 350, protein: 14, carbs: 42, fat: 14 },
    ingredients: [
      '400 g firm tofu',
      '8 corn tortillas',
      '1 tbsp chipotle in adobo',
      '2 cups shredded cabbage',
      '1 avocado',
      'Lime, salt'
    ],
    steps: [
      'Crisp tofu in a skillet with oil and chipotle.',
      'Warm tortillas, assemble with slaw and avocado.',
      'Finish with lime and salt.'
    ]
  },
  {
    id: 'gluten-free-brownies',
    title: 'Gluten-Free Fudgy Brownies',
    description: 'Ultra fudgy brownies with crackly tops; naturally gluten-free.',
    cuisine: 'American',
    categories: ['Gluten-Free', 'Desserts'],
    image: '/img/brownies.jpg',
    prepMinutes: 10,
    cookMinutes: 25,
    servings: 12,
    nutrition: { calories: 280, protein: 4, carbs: 32, fat: 16 },
    ingredients: [
      '170 g chocolate',
      '115 g butter',
      '150 g sugar',
      '2 eggs',
      '30 g cocoa powder',
      '1 tsp vanilla, pinch salt'
    ],
    steps: [
      'Melt chocolate and butter.',
      'Whisk in sugar, eggs, cocoa, vanilla, and salt.',
      'Bake 20–25 minutes at 175°C/350°F.'
    ]
  },
  {
    id: 'vietnamese-spring-rolls',
    title: 'Vietnamese Fresh Spring Rolls',
    description: 'Rice paper rolls with herbs, shrimp or tofu, and peanut sauce.',
    cuisine: 'Vietnamese',
    categories: ['Gluten-Free', 'Vegetarian'],
    image: '/img/Springrolls.jpg',
    prepMinutes: 25,
    cookMinutes: 0,
    servings: 4,
    nutrition: { calories: 230, protein: 10, carbs: 34, fat: 6 },
    ingredients: [
      'Rice paper',
      'Rice vermicelli',
      'Herbs and lettuce',
      'Shrimp or tofu',
      'Peanut dipping sauce'
    ],
    steps: [
      'Soften wrappers and fill with noodles, herbs, protein.',
      'Roll tightly and serve with sauce.'
    ]
  }
]

export function findRecipeById(id) {
  return recipes.find((r) => r.id === id)
}

export function searchRecipes({ query = '', category = 'All', cuisine = 'All' }) {
  const q = query.trim().toLowerCase()
  return recipes.filter((r) => {
    const matchesQuery = q
      ? (
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.toLowerCase().includes(q))
        )
      : true
    const matchesCategory = category === 'All' ? true : r.categories.includes(category)
    const matchesCuisine = cuisine === 'All' ? true : r.cuisine === cuisine
    return matchesQuery && matchesCategory && matchesCuisine
  })
}

