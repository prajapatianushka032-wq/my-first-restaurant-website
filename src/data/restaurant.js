// Edit this single file to customize your restaurant's menu, hours, and details.

export const restaurant = {
  name: 'Spice Garden',
  tagline: 'Multi-Cuisine Family Restaurant',
  heroHeading: 'Authentic Flavours, Served With Warmth',
  heroSubtitle:
    'From sizzling North Indian curries and wok-tossed Chinese classics to wood-fired Continental favourites — crafted fresh every day for families and friends.',
  phone: '+91 98765 43210',
  email: 'reservations@spicegarden.in',
  address: '24 Heritage Plaza, MG Road, Civil Lines',
  hours: [
    { day: 'Mon – Fri', time: '12:00 PM – 11:00 PM' },
    { day: 'Sat – Sun', time: '11:30 AM – 11:30 PM' },
  ],
  heroImage:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1800&q=80',
  storyImage:
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
  stats: [
    { value: '15+', label: 'Years of Heritage' },
    { value: '80+', label: 'Multi-Cuisine Dishes' },
    { value: '4.9', label: 'Google Rating' },
    { value: '250+', label: 'Family Seating' },
  ],
};

export const menuCategories = [
  'All',
  'Starters',
  'Indian Main',
  'Chinese',
  'Continental',
  'Desserts & Drinks',
];

export const menuItems = [
  {
    id: 1,
    name: 'Paneer Tikka Angara',
    category: 'Starters',
    price: 319,
    isVeg: true,
    popular: true,
    spicy: true,
    description:
      'Smoky cottage cheese cubes marinated in hung curd, Kashmiri chilli, and roasted spices, char-grilled in clay tandoor.',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 2,
    name: 'Crispy Corn Salt & Pepper',
    category: 'Starters',
    price: 259,
    isVeg: true,
    popular: false,
    spicy: false,
    description:
      'Golden fried sweet corn kernels tossed with cracked black pepper, spring onions, bell peppers, and lime.',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 3,
    name: 'Tandoori Chicken Platter',
    category: 'Starters',
    price: 449,
    isVeg: false,
    popular: true,
    spicy: true,
    description:
      'Classic bone-in chicken marinated overnight in yogurt and aromatic masala, served with mint chutney and onion rings.',
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 4,
    name: 'Dal Makhani Signature',
    category: 'Indian Main',
    price: 329,
    isVeg: true,
    popular: true,
    spicy: false,
    description:
      'Whole black lentils slow-simmered for 18 hours with butter, tomato puree, and fresh cream.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 5,
    name: 'Old Delhi Butter Chicken',
    category: 'Indian Main',
    price: 429,
    isVeg: false,
    popular: true,
    spicy: false,
    description:
      'Charred tandoori chicken simmered in a velvety tomato-cashew gravy finished with kasuri methi and cream.',
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 6,
    name: 'Hyderabadi Veg Dum Biryani',
    category: 'Indian Main',
    price: 349,
    isVeg: true,
    popular: false,
    spicy: true,
    description:
      'Long-grain basmati rice layered with saffron, seasonal vegetables, caramelized onions, and served with raita.',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 7,
    name: 'Wok-Tossed Hakka Noodles',
    category: 'Chinese',
    price: 269,
    isVeg: true,
    popular: true,
    spicy: false,
    description:
      'Street-style smoky noodles stir-fried with julienned cabbage, carrots, capsicum, soy, and garlic oil.',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 8,
    name: 'Chilli Chicken Dry / Gravy',
    category: 'Chinese',
    price: 369,
    isVeg: false,
    popular: false,
    spicy: true,
    description:
      'Crispy battered chicken tossed in spicy garlic-soy sauce with green chillies and crunchy bell peppers.',
    image:
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 9,
    name: 'Wood-Fired Margherita Pizza',
    category: 'Continental',
    price: 379,
    isVeg: true,
    popular: true,
    spicy: false,
    description:
      'Hand-stretched thin crust topped with San Marzano tomato sauce, fresh buffalo mozzarella, and basil leaves.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 10,
    name: 'Creamy Alfredo Penne Pasta',
    category: 'Continental',
    price: 339,
    isVeg: true,
    popular: false,
    spicy: false,
    description:
      'Al dente penne tossed in a rich parmesan garlic cream sauce with roasted broccoli and herbs, served with garlic bread.',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 11,
    name: 'Sizzling Chocolate Brownie',
    category: 'Desserts & Drinks',
    price: 229,
    isVeg: true,
    popular: true,
    spicy: false,
    description:
      'Warm walnut fudge brownie served on a hot sizzler plate with vanilla bean ice cream and dark chocolate sauce.',
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 12,
    name: 'Mango Saffron Lassi',
    category: 'Desserts & Drinks',
    price: 149,
    isVeg: true,
    popular: false,
    spicy: false,
    description:
      'Thick, chilled yogurt blended with ripe Alphonso mango pulp, a pinch of cardamom, and saffron strands.',
    image:
      'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=80',
  },
];

export const reviews = [
  {
    name: 'Priya Sharma',
    role: 'Family Dinner Guest',
    rating: 5,
    comment:
      'Best place in town for a family outing! The Butter Chicken and Hakka Noodles were amazing, and the staff made our parents feel so welcome.',
  },
  {
    name: 'Rahul Verma',
    role: 'Local Food Guide',
    rating: 5,
    comment:
      'Rare to find a multi-cuisine restaurant where Indian, Chinese, and Pizza all taste genuinely authentic. Their Dal Makhani is a must-try.',
  },
  {
    name: 'Neha Patel',
    role: 'Weekend Regular',
    rating: 5,
    comment:
      'Cozy ambience, quick service, and generous portions. We booked a table for 10 for my birthday and everything went seamlessly.',
  },
];
