// Fashion product data
export const products = [
  {
    id: '1',
    name: 'Premium Denim Jacket',
    price: 4999,
    originalPrice: 6999,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1601584942197-04bbb2b034fe?w=500&h=600&fit=crop',
    rating: 4.8,
    reviews: 245,
    aiMatch: 92,
    sustainability: 8,
    description: 'Classic denim jacket made from organic cotton',
  },
  {
    id: '2',
    name: 'Silk Blend Dress',
    price: 3499,
    originalPrice: 5499,
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1595777712802-a6fd3ead47a1?w=500&h=600&fit=crop',
    rating: 4.9,
    reviews: 189,
    aiMatch: 95,
    sustainability: 9,
    description: 'Elegant silk blend dress perfect for any occasion',
  },
  {
    id: '3',
    name: 'Sustainable Sneakers',
    price: 2999,
    originalPrice: 4499,
    category: 'Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=600&fit=crop',
    rating: 4.7,
    reviews: 312,
    aiMatch: 88,
    sustainability: 9,
    description: 'Eco-friendly sneakers made from recycled materials',
  },
  {
    id: '4',
    name: 'Linen Shirt',
    price: 1999,
    originalPrice: 3499,
    category: 'Tops',
    image: 'https://images.unsplash.com/photo-1598033129519-70b4e92b4f63?w=500&h=600&fit=crop',
    rating: 4.6,
    reviews: 156,
    aiMatch: 85,
    sustainability: 9,
    description: 'Breathable linen shirt for summer comfort',
  },
  {
    id: '5',
    name: 'Tailored Blazer',
    price: 5999,
    originalPrice: 8999,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1591047990635-1b9e87db540f?w=500&h=600&fit=crop',
    rating: 4.9,
    reviews: 201,
    aiMatch: 96,
    sustainability: 7,
    description: 'Perfect fit tailored blazer for professional settings',
  },
  {
    id: '6',
    name: 'Wool Trousers',
    price: 3499,
    originalPrice: 5999,
    category: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop',
    rating: 4.8,
    reviews: 178,
    aiMatch: 90,
    sustainability: 8,
    description: 'Premium wool trousers with perfect drape',
  },
];

// Wardrobe items
export const wardrobeItems = [
  {
    id: 'w1',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=400&fit=crop',
    name: 'Black T-Shirt',
    color: 'Black',
    category: 'Tops',
    count: 3,
  },
  {
    id: 'w2',
    image: 'https://images.unsplash.com/photo-1542272604-787c62d465d1?w=400&h=400&fit=crop',
    name: 'Blue Jeans',
    color: 'Blue',
    category: 'Bottoms',
    count: 2,
  },
  {
    id: 'w3',
    image: 'https://images.unsplash.com/photo-1591047990635-1b9e87db540f?w=400&h=400&fit=crop',
    name: 'Navy Blazer',
    color: 'Navy',
    category: 'Outerwear',
    count: 1,
  },
  {
    id: 'w4',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    name: 'White Sneakers',
    color: 'White',
    category: 'Shoes',
    count: 1,
  },
];

// Trending items
export const trendingItems = [
  {
    title: 'Oversized Blazers',
    image: 'https://images.unsplash.com/photo-1591047990635-1b9e87db540f?w=400&h=300&fit=crop',
  },
  {
    title: 'Maxi Dresses',
    image: 'https://images.unsplash.com/photo-1595777712802-a6fd3ead47a1?w=400&h=300&fit=crop',
  },
  {
    title: 'Minimalist White',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400&h=300&fit=crop',
  },
  {
    title: 'Statement Belts',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=300&fit=crop',
  },
];

// Outfit recommendations
export const outfitRecommendations = [
  {
    occasion: 'College',
    outfits: [
      {
        name: 'Casual College Look',
        image: 'https://images.unsplash.com/photo-1515224050635-25ee43edae27?w=400&h=500&fit=crop',
        items: ['T-Shirt', 'Jeans', 'Sneakers'],
        estimatedCost: 2999,
      },
      {
        name: 'Smart Casual',
        image: 'https://images.unsplash.com/photo-1595814050953-e835b5f6a8bd?w=400&h=500&fit=crop',
        items: ['Shirt', 'Chinos', 'Loafers'],
        estimatedCost: 4999,
      },
    ],
  },
  {
    occasion: 'Wedding',
    outfits: [
      {
        name: 'Elegant Formal',
        image: 'https://images.unsplash.com/photo-1595777712802-a6fd3ead47a1?w=400&h=500&fit=crop',
        items: ['Formal Dress', 'Heels', 'Clutch'],
        estimatedCost: 12999,
      },
      {
        name: 'Sophisticated',
        image: 'https://images.unsplash.com/photo-1591047990635-1b9e87db540f?w=400&h=500&fit=crop',
        items: ['Blazer', 'Trousers', 'Dress Shoes'],
        estimatedCost: 8999,
      },
    ],
  },
  {
    occasion: 'Interview',
    outfits: [
      {
        name: 'Professional Look',
        image: 'https://images.unsplash.com/photo-1591047990635-1b9e87db540f?w=400&h=500&fit=crop',
        items: ['Blazer', 'Trousers', 'Formal Shirt'],
        estimatedCost: 7999,
      },
    ],
  },
];

// Wardrobe analysis
export const wardrobeAnalysis = {
  totalItems: 47,
  mostUsedColor: 'Black',
  colorBreakdown: [
    { name: 'Black', count: 15, percentage: 32 },
    { name: 'Blue', count: 12, percentage: 26 },
    { name: 'White', count: 10, percentage: 21 },
    { name: 'Navy', count: 7, percentage: 15 },
    { name: 'Others', count: 3, percentage: 6 },
  ],
  clothingBreakdown: [
    { category: 'Tops', count: 18 },
    { category: 'Bottoms', count: 14 },
    { category: 'Outerwear', count: 8 },
    { category: 'Shoes', count: 7 },
  ],
  missingEssentials: [
    {
      name: 'Navy Blazer',
      reason: 'Pairs well with existing basics',
      impact: '35% more outfit combinations',
      priority: 'High',
    },
    {
      name: 'White Dress Shirt',
      reason: 'Versatile for professional settings',
      impact: '25% more outfit combinations',
      priority: 'High',
    },
    {
      name: 'Neutral Cardigan',
      reason: 'Layering piece for spring/fall',
      impact: '20% more outfit combinations',
      priority: 'Medium',
    },
    {
      name: 'Statement Accessories',
      reason: 'Elevates existing outfits',
      impact: '15% more outfit combinations',
      priority: 'Low',
    },
  ],
};

// Budget data
export const budgetData = {
  monthly: 5000,
  spent: 3200,
  remaining: 1800,
  expenses: [
    { month: 'Jan', spent: 4200, budget: 5000 },
    { month: 'Feb', spent: 3800, budget: 5000 },
    { month: 'Mar', spent: 5200, budget: 5000 },
    { month: 'Apr', spent: 3200, budget: 5000 },
    { month: 'May', spent: 4500, budget: 5000 },
    { month: 'Jun', spent: 3200, budget: 5000 },
  ],
  categoryBreakdown: [
    { category: 'Tops', spent: 800 },
    { category: 'Bottoms', spent: 1200 },
    { category: 'Outerwear', spent: 800 },
    { category: 'Shoes', spent: 400 },
  ],
};

// Sustainability data
export const sustainabilityData = {
  score: 7.2,
  carbonImpact: '45 kg CO2',
  recyclabilityScore: 85,
  productLifespan: '2.5 years',
  ecoRating: 'Good',
  recommendations: [
    'Switch to sustainable brands (impact: +1.5 points)',
    'Buy less, choose quality (impact: +2 points)',
    'Support eco-brands (impact: +1 point)',
  ],
};

// Return predictions
export const returnPredictions = {
  fitConfidence: 92,
  comfortScore: 89,
  returnRisk: 8,
  riskLevel: 'Low',
  reasons: [
    'Similar item purchased before',
    'High brand rating (4.8/5)',
    'Size matches your profile',
  ],
};

// Trending colors for current season
export const trendingColors = [
  { name: 'Sage Green', hex: '#9CAF88' },
  { name: 'Warm Taupe', hex: '#B8A89B' },
  { name: 'Cream', hex: '#FFF8F0' },
  { name: 'Charcoal', hex: '#36454F' },
  { name: 'Rust', hex: '#B7410E' },
];
