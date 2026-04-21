const mongoose = require('mongoose');

// 1. Connect to your Database
mongoose.connect('mongodb://127.0.0.1:27017/CafeDB')
    .then(() => console.log("Connected to MongoDB for seeding..."))
    .catch(err => console.error("Connection error:", err));

// 2. Define the Schema (Must match your server.js)
const MenuItem = mongoose.model('MenuItem', new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    image: String,
    description: String,
    diet: { type: String, enum: ['Veg', 'Non-Veg'] }
}));

const items = [
    // --- TEA ---
    { name: "Masala Chai", category: "Tea", price: 40, diet: "Veg", description: "Brewed with ginger, cardamom, and secret spices.", image:"images/mtea.webp" },
    { name: "Adrak Chai", category: "Tea", price: 35, diet: "Veg", description: "Strong ginger infused tea to refresh your soul.", image: "images/Achai.jpeg" },
    { name: "Irani Chai", category: "Tea", price: 50, diet: "Veg", description: "Hyderabadi style creamy, slow-boiled tea.", image: "images/Ichai.avif" },
    { name: "Lemon Tea", category: "Tea", price: 30, diet: "Veg", description: "Light and refreshing black tea with lemon zest.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400" },

    // --- COFFEE ---
    { name: "Hot Chocolate", category: "Coffee", price: 50, diet: "Veg", description: "Authentic thick hot chocolate milk.", image: "images/hot-chocolate.webp" },
    { name: "Filter Coffee", category: "Coffee", price: 60, diet: "Veg", description: "South Indian decoction with frothy milk.", image: "images/Fco.webp" },
    { name: "Cold Coffee", category: "Coffee", price: 90, diet: "Veg", description: "Blended with ice cream and chocolate syrup.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400" },
    { name: "Cappuccino", category: "Coffee", price: 120, diet: "Veg", description: "Strong espresso with thick milk foam.", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400" },

    // --- SNACKS ---
    { name: "Vada Pav", category: "Snacks", price: 30, diet: "Veg", description: "The classic Mumbai street burger.", image: "images/VadaPav.jpeg" },
    { name: "Samosa (2pcs)", category: "Snacks", price: 40, diet: "Veg", description: "Crispy pastry filled with spiced potatoes.", image: "images/Samosa.png" },
    { name: "Paneer Tikka", category: "Snacks", price: 180, diet: "Veg", description: "Marinated cottage cheese grilled in tandoor.", image: "images/paneertikka.jpg" },
    { name: "Chicken 65", category: "Snacks", price: 220, diet: "Non-Veg", description: "Spicy, deep-fried chicken tempered with curry leaves.", image: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?w=400" },
    { name: "Egg Pakora", category: "Snacks", price: 80, diet: "Non-Veg", description: "Boiled eggs dipped in gram flour batter and fried.", image: "images/eggpakoda.jpg" },

    // --- BREADS ---
    { name: "Butter Naan", category: "Breads", price: 40, diet: "Veg", description: "Soft tandoori bread glazed with butter.", image: "images/butternaan.jpg" },
    { name: "Tandoori Roti", category: "Breads", price: 20, diet: "Veg", description: "Traditional whole wheat bread.", image: "images/TandooriRoti.webp" },
    { name: "Garlic Naan", category: "Breads", price: 55, diet: "Veg", description: "Infused with chopped garlic and coriander.", image: "images/Garlic Naan.jpg" },

    // --- MEALS ---
    { name: "Butter Chicken", category: "Meals", price: 350, diet: "Non-Veg", description: "Creamy tomato gravy with tandoori chicken chunks.", image: "images/butter-chicken.jpg" },
    { name: "Paneer Butter Masala", category: "Meals", price: 280, diet: "Veg", description: "Cottage cheese in a rich makhani gravy.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400" },
    { name: "Chicken Biryani", category: "Meals", price: 320, diet: "Non-Veg", description: "Long grain basmati rice cooked with aromatic spices.", image: "images/chicken-biryani.jpg" },
    { name: "Dal Tadka", category: "Meals", price: 150, diet: "Veg", description: "Yellow lentils tempered with cumin and garlic.", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400" },

    // --- BEVERAGES ---
    { name: "Mango Lassi", category: "Beverages", price: 80, diet: "Veg", description: "Traditional yogurt based drink with mango pulp.", image: "images/mango-lassi.webp" },
    { name: "Masala Soda", category: "Beverages", price: 50, diet: "Veg", description: "Spiced lemon soda with black salt.", image: "images/masala_soda.avif" },
    { name: "Fresh Lime Soda", category: "Beverages", price: 45, diet: "Veg", description: "Sweet or salty lemon refreshment.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400" }
];

// 3. Execution Logic
const seedDB = async () => {
    // ERASE PREVIOUS DATA
    await MenuItem.deleteMany({});
    console.log("Database cleared!");

    // INSERT NEW 30+ ITEMS
    await MenuItem.insertMany(items);
    console.log(`${items.length} Authentic items added!`);
    
    mongoose.connection.close();
    console.log("Seeding complete. Connection closed.");
};

seedDB();