const cities = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Jaipur",
  "Chennai",
  "Hyderabad",
  "Kolkata",
  "Pune",
  "Mysore",
  "Mangalore",
];

const ratings = [4.6, 4.7, 4.8, 4.9, 4.5, 4.8, 4.7, 4.9, 4.6, 4.8];
const reviews = [210, 298, 412, 534, 567, 389, 455, 620, 345, 501];
const prices = [350, 400, 450, 500, 550, 600, 650, 700, 750, 800];

const vegNames = [
  "Grand Kitchen",
  "Spice Garden",
  "Golden Spoon",
  "Royal Feast",
  "Green Leaf Caterers",
  "Heritage Veg Dining",
  "Classic Caterers",
  "Urban Tadka",
  "Taste of India",
  "Maharaja Caterers",
];

const nonVegNames = [
  "Royal Grill",
  "Smoke House Caterers",
  "Spice Route Non-Veg",
  "Flame Feast",
  "Mughal Treats",
  "Coastal Delights",
  "The Meat House",
  "Nawab Caterers",
  "Tandoor Kingdom",
  "Grand Platter",
];

const breakfastItems = [
  "Idli", "Dosa", "Pongal", "Poori", "Upma", "Vada", "Paratha", "Sandwich", "Pancakes", "Waffles",
  "French Toast", "Uttapam", "Kesari", "Chapati Kurma", "Kichdi", "Aloo Paratha", "Masala Dosa", "Rava Dosa", "Appam", "Puttu"
];

const lunchItems = [
  "Veg Meals", "North Indian Thali", "Paneer Butter Masala", "Dal Tadka", "Veg Biryani", "Jeera Rice", "Curd Rice", "Sambar Rice", "Lemon Rice", "Fried Rice",
  "Noodles", "Chole Bhature", "Rajma Rice", "Veg Pulao", "Kadai Paneer", "Mix Veg Curry", "Mushroom Masala", "Veg Kofta", "Chapati", "Naan"
];

const dinnerItems = [
  "Butter Naan", "Paneer Tikka Masala", "Veg Fried Rice", "Veg Manchurian", "Malai Kofta", "Dal Makhani", "Roti", "Kulcha", "Hyderabadi Veg Biryani", "Veg Kurma",
  "Stuffed Paratha", "Matar Paneer", "Palak Paneer", "Tomato Rice", "Veg Pulao", "Tandoori Roti", "Mushroom Rice", "Hakka Noodles", "Crispy Corn", "Spring Roll"
];

const snackItems = [
  "Samosa", "Cutlet", "Puffs", "Pakoda", "Bonda", "French Fries", "Chilli Toast", "Paneer Roll", "Spring Roll", "Burger",
  "Pizza Slice", "Mini Sandwich", "Corn Chaat", "Pani Puri", "Dahi Puri", "Masala Peanuts", "Murukku", "Chips", "Nachos", "Mini Tacos"
];

const beverageItems = [
  "Tea", "Coffee", "Lemon Juice", "Badam Milk", "Rose Milk", "Cold Coffee", "Mango Juice", "Orange Juice", "Watermelon Juice", "Milkshake",
  "Soft Drinks", "Mocktails", "Lassi", "Buttermilk", "Fresh Lime Soda", "Hot Chocolate", "Green Tea", "Black Coffee", "Tender Coconut", "Fruit Punch"
];

const complimentaryItems = [
  "Welcome Drink", "Sweet Box", "Ice Cream Cup", "Fruit Bowl", "Mini Dessert", "Chocolate Bites", "Cookies", "Dry Fruit Pack", "Mini Juice", "Candy Bowl",
  "Cupcake", "Brownie Bite", "Mini Muffin", "Payasam Cup", "Kesari Cup", "Mini Jalebi", "Fruit Custard", "Mini Gulab Jamun", "Popcorn Cup", "Water Bottle"
];

function buildMenu(baseItems, category, count = 100) {
  const menu = [];
  for (let i = 0; i < count; i++) {
    const item = baseItems[i % baseItems.length];
    menu.push({
      id: `${category}-${i + 1}`,
      name: `${item} ${i + 1}`,
      category,
    });
  }
  return menu;
}

const vegCaterers = vegNames.map((name, index) => ({
  id: `veg-${index + 1}`,
  name,
  city: cities[index % cities.length],
  type: "veg",
  rating: ratings[index % ratings.length],
  reviews: reviews[index % reviews.length],
  pricePerPlate: prices[index % prices.length],
}));

const nonVegCaterers = nonVegNames.map((name, index) => ({
  id: `nonveg-${index + 1}`,
  name,
  city: cities[(index + 2) % cities.length],
  type: "non-veg",
  rating: ratings[(index + 3) % ratings.length],
  reviews: reviews[(index + 4) % reviews.length],
  pricePerPlate: prices[(index + 2) % prices.length],
}));

export const caterers = {
  veg: vegCaterers,
  "non-veg": nonVegCaterers,
};

export const foodMenus = {
  veg: {
    breakfast: buildMenu(breakfastItems, "Breakfast", 100),
    lunch: buildMenu(lunchItems, "Lunch", 100),
    dinner: buildMenu(dinnerItems, "Dinner", 100),
    snacks: buildMenu(snackItems, "Snacks", 100),
    beverages: buildMenu(beverageItems, "Beverages", 100),
    complimentary: buildMenu(complimentaryItems, "Complimentary", 100),
  },
  "non-veg": {
    breakfast: buildMenu(
      [...breakfastItems, "Egg Omelette", "Chicken Sandwich", "Keema Dosa", "Egg Bhurji"],
      "Breakfast",
      100
    ),
    lunch: buildMenu(
      [
        "Chicken Biryani", "Mutton Biryani", "Fish Curry", "Chicken Curry", "Butter Chicken",
        "Egg Fried Rice", "Chicken Noodles", "Prawn Masala", "Mutton Rogan Josh", "Grilled Fish",
        "Chicken Pulao", "Egg Curry", "Pepper Chicken", "Chicken Tikka Masala", "Mutton Curry",
        "Fish Fry", "Chicken Kebab", "Prawn Biryani", "Chicken Roast", "Seafood Platter",
      ],
      "Lunch",
      100
    ),
    dinner: buildMenu(
      [
        "Butter Chicken", "Chicken Tikka", "Mutton Korma", "Fish Fry", "Chicken Fried Rice",
        "Chicken Noodles", "Prawn Curry", "Grilled Chicken", "Kebab Platter", "Egg Curry",
        "Chicken Chettinad", "Mutton Biryani", "Chicken Roast", "Fish Masala", "Chicken Malai Tikka",
        "Prawn Fry", "Mutton Pepper Fry", "Tandoori Chicken", "Chicken Steak", "Seafood Curry",
      ],
      "Dinner",
      100
    ),
    snacks: buildMenu(
      [
        "Chicken Puff", "Chicken Roll", "Egg Puff", "Chicken Cutlet", "Fish Finger",
        "Chicken Burger", "Chicken Popcorn", "Mini Kebab", "Chicken Samosa", "Prawn Roll",
        "Chicken Nuggets", "Egg Sandwich", "Chicken Toast", "Fish Cutlet", "Chicken Fries",
        "Chicken Spring Roll", "Mini Shawarma", "Mutton Puff", "Chicken Tacos", "Chicken Bites",
      ],
      "Snacks",
      100
    ),
    beverages: buildMenu(beverageItems, "Beverages", 100),
    complimentary: buildMenu(complimentaryItems, "Complimentary", 100),
  },
};