export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "Veg" | "Non-Veg" | "Drinks";
  image: string;
  isFeatured?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Classic Margherita Pizza",
    description: "Fresh mozzarella, San Marzano tomatoes, and basil on our signature sourdough crust.",
    price: 12.99,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop",
    isFeatured: true,
  },
  {
    id: "2",
    name: "Truffle Mushroom Risotto",
    description: "Creamy Arborio rice with wild mushrooms, parmesan, and a hint of truffle oil.",
    price: 18.50,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop",
    isFeatured: true,
  },
  {
    id: "3",
    name: "Grilled Atlantic Salmon",
    description: "Pan-seared salmon fillet served with asparagus and a lemon-butter sauce.",
    price: 24.00,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    isFeatured: true,
  },
  {
    id: "4",
    name: "Loca Signature Burger",
    description: "Prime beef patty, smoked bacon, cheddar, and our secret house sauce.",
    price: 15.99,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "5",
    name: "Pasta Carbonara",
    description: "Traditional recipe with pancetta, egg yolk, pecorino romano, and black pepper.",
    price: 16.50,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "6",
    name: "Garden Fresh Salad",
    description: "Seasonal greens, cherry tomatoes, cucumbers, and balsamic vinaigrette.",
    price: 10.50,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "7",
    name: "Classic Mojito",
    description: "Fresh mint, lime juice, white rum, and soda water.",
    price: 9.00,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "8",
    name: "Old Fashioned",
    description: "Bourbon, sugar, bitters, and orange zest.",
    price: 11.00,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop",
  },
];

export const reviews = [
  {
    id: "1",
    name: "Sarah Johnson",
    comment: "The best dining experience I've had in a long time. The salmon was cooked to perfection!",
    rating: 5,
  },
  {
    id: "2",
    name: "Michael Chen",
    comment: "Amazing atmosphere and even better food. The truffle risotto is a must-try.",
    rating: 5,
  },
  {
    id: "3",
    name: "Emma Davis",
    comment: "Friendly staff and delicious cocktails. Will definitely be coming back!",
    rating: 4,
  },
];
