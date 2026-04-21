// --- script.js: Central Logic for The Desi Roast ---

/**
 * 1. Global Add to Cart Function
 * Handles quantity logic and saves to localStorage
 */
function addToCart(id, name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if item already exists in cart to increment quantity
    const existingItemIndex = cart.findIndex(item => item.id === id);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity = (cart[existingItemIndex].quantity || 1) + 1;
    } else {
        // Add new item with initial quantity of 1
        cart.push({ id, name, price, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount(); // Update the navbar immediately
    alert(`${name} added to cart!`);
}

/**
 * 2. Update Navbar Cart Badge
 * Prevents the "null" error by checking if element exists first
 */
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Sum up all quantities
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    const countElement = document.getElementById('cart-count');
    if (countElement) {
        countElement.innerText = totalItems;
    }
}

/**
 * 3. Logout Logic
 * Clears session data and returns to home
 */
function logout() {
    localStorage.removeItem('customerName');
    localStorage.removeItem('userName');
    localStorage.removeItem('lastOrderId');
    window.location.href = 'index.html';
}

/**
 * 4. Run on every page load
 */
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    // Check for user name to update profile links if they exist
    const userName = localStorage.getItem('customerName');
    const profileLink = document.getElementById('profile-name');
    if (profileLink && userName) {
        profileLink.innerText = userName;
    }
});