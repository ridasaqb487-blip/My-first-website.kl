import { Store } from "./types";

export const DEFAULT_STORES: Store[] = [
  {
    id: "1",
    name: "Multan Burger House",
    type: "restaurant",
    category: "Fast Food",
    location: "Gulgasht Colony, Multan",
    time: "25-35 min",
    rating: "4.8",
    emoji: "🍔",
    items: [
      { name: "Zinger Burger", price: 450 },
      { name: "Chicken Burger", price: 350 },
      { name: "Fries", price: 200 }
    ]
  },
  {
    id: "2",
    name: "Bosan Road Pizza",
    type: "restaurant",
    category: "Pizza",
    location: "Bosan Road, Multan",
    time: "30-40 min",
    rating: "4.6",
    emoji: "🍕",
    items: [
      { name: "Small Pizza", price: 750 },
      { name: "Large Pizza", price: 1500 },
      { name: "Garlic Bread", price: 300 }
    ]
  },
  {
    id: "3",
    name: "Desi Handi Multan",
    type: "restaurant",
    category: "Desi Food",
    location: "Cantt, Multan",
    time: "35-45 min",
    rating: "4.7",
    emoji: "🍛",
    items: [
      { name: "Chicken Karahi", price: 1400 },
      { name: "Biryani", price: 350 },
      { name: "Naan", price: 40 }
    ]
  },
  {
    id: "4",
    name: "Fresh Mart",
    type: "mart",
    category: "Grocery",
    location: "Shah Rukn-e-Alam Colony, Multan",
    time: "20-30 min",
    rating: "4.5",
    emoji: "🛒",
    items: [
      { name: "Milk Pack", price: 250 },
      { name: "Eggs Dozen", price: 360 },
      { name: "Bread", price: 180 }
    ]
  },
  {
    id: "5",
    name: "Cold Drinks Mart",
    type: "mart",
    category: "Drinks",
    location: "Model Town, Multan",
    time: "15-25 min",
    rating: "4.4",
    emoji: "🥤",
    items: [
      { name: "Pepsi 1.5L", price: 220 },
      { name: "Water Bottle", price: 80 },
      { name: "Juice Pack", price: 160 }
    ]
  }
];

export const CATEGORIES = ["all", "Fast Food", "Desi Food", "Pizza", "Grocery", "Drinks"];
