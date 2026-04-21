const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const Razorpay = require('razorpay');
const path = require('path');
const app = express();
app.use(cors({
    origin: '*',
    exposedHeaders: ['x-rtb-fingerprint-id'] // Explicitly expose required headers if needed
}));
app.use(bodyParser.json());


// This tells the server to send your index.html file when you go to localhost:3000
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 1. Connect to MongoDB Compass (Local)
mongoose.connect('mongodb://localhost:27017/CafeDB')
.then(() => console.log("Connected to MongoDB!"))
.catch(err => console.error("Could not connect to MongoDB", err));

// 2. Define the User "Blueprint" (Schema)
const userSchema = new mongoose.Schema({
    fullName: String,
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: String // "customer" or "admin"
});

const User = mongoose.model('User', userSchema);

// 3. Logic: Registration (Sign Up)
app.post('/register', async (req, res) => {
    try {
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).send({ message: "User registered successfully!" });
    } catch (error) {
        res.status(400).send({ message: "Registration failed. Email might already exist." });
    }
});

// 4. Logic: Login


// Logic: Universal Login (Handles both Customer and Admin)
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        // Find the user with matching email and password
        const user = await User.findOne({ email: email, password: password });

        if (user) {
            // Send back the role so frontend can redirect correctly
            res.send({ 
                success: true, 
                message: "Login Successful", 
                role: user.role, 
                name: user.fullName 
            });
        } else {
            res.status(401).send({ success: false, message: "Invalid credentials" });
        }
    } catch (error) {
        res.status(500).send({ success: false, message: "Server error" });
    }
});



app.put('/update-order-status/:id', async (req, res) => {
    try {
        const { status } = req.body;
        await Order.findByIdAndUpdate(req.params.id, { status: status });
        res.status(200).send({ message: `Order updated to ${status}` });
    } catch (error) {
        res.status(500).send({ message: "Update failed" });
    }
});



// Define the Menu Item "Blueprint"
const menuSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    image: String, // URL of the image
    description: String,
    diet: { type: String, enum: ['Veg', 'Non-Veg'], default: 'Veg' },
    available: { type: Boolean, default: true }
});

const MenuItem = mongoose.model('MenuItem', menuSchema);

// Logic: Add New Menu Item (Admin only)
// Add this route to server.js
app.post('/menu', async (req, res) => {
    try {
        const { name, price, category, image, description } = req.body;

        // 1. Create a new instance of your Menu model
        const newItem = new MenuItem({
            name,
            price,
            category,
            image,
            description
        });

        // 2. Save it to MongoDB
        await newItem.save();

        // 3. Respond with the saved item to stop the 404 error
        res.status(201).json(newItem);
    } catch (err) {
        console.error("Error saving menu item:", err);
        res.status(500).json({ message: "Failed to add item to database" });
    }
});

app.get('/menu', async (req, res) => {
    const items = await MenuItem.find(); // or your model name
    res.json(items);
});

// Logic: Get All Menu Items (For both Admin and Customer)
// Updated Get Orders route to allow filtering
// Add or update this route in server.js
app.get('/orders', async (req, res) => {
    try {
        const { customer } = req.query; // Get name from the URL query string
        let filter = {};

        if (customer) {
            filter = { customer: customer }; // Only find orders for this user
        }

        const orders = await Order.find(filter).sort({ date: -1 }); // Newest first
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});



// Order Schema
const orderSchema = new mongoose.Schema({
    customer: String,
    items: String,
    total: String,
    status: { type: String, default: "Preparing" },
    date: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

// API to Place Order
app.post('/place-order', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        const savedOrder = await newOrder.save(); // Capture the saved document
        
        // Explicitly return the orderId for the frontend redirect
        res.status(201).json({ 
            success: true,
            orderId: savedOrder._id 
        });
    } catch (error) {
        console.error("Order save error:", error);
        res.status(400).json({ success: false, message: "Order Failed." });
    }
});

// API for Admin to view Orders
// --- Add this to your server.js ---
app.get('/order-status/:id', async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        // Send back ONLY the status as JSON
        res.json({ status: order.status });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});



// Initialize Razorpay with your Test Keys (get these from Razorpay Dashboard)
const razorpay = new Razorpay({
    key_id: 'rzp_test_rIefpJcS4HxhXA', 
    key_secret: 'a9lr22Xo2cdbbV9nn7fOq0YV'
});

// Logic: Create Razorpay Order
app.post('/create-razorpay-order', async (req, res) => {
    try {
        const options = {
            amount: req.body.amount , // Razorpay works in paise (100 = ₹1)
            currency: "INR",
            receipt: "receipt_" + Math.random().toString(36).substring(7)
        };
        const order = await razorpay.orders.create(options);
        res.status(200).json(order);
    } catch (err) {
        res.status(500).send(err);
    }
});


// Add this to server.js
app.delete('/menu/:id', async (req, res) => {
    try {
        const itemId = req.params.id;
        
        // Find the item by ID and remove it from MongoDB
        const deletedItem = await MenuItem.findByIdAndDelete(itemId);

        if (!deletedItem) {
            return res.status(404).json({ message: "Item not found" });
        }

        // Send a success response to the frontend
        res.status(200).json({ message: "Item deleted successfully" });
    } catch (err) {
        console.error("Delete Error:", err);
        res.status(500).json({ message: "Server error during deletion" });
    }
});



app.listen(3000, () => console.log("Server running on http://localhost:3000"));