const express = require('express');
const path = require('path'); 
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static(__dirname));

// Complete 20 Products Database (10 Mobiles + 10 Laptops)
const products = [
    // === MOBILES ===
    { id: 1, type: "mobile", name: "iPhone 15 Pro", mrp: 129900, sellPrice: 119900, tag: "Trending Deal" },
    { id: 2, type: "mobile", name: "Samsung Galaxy S24 Ultra", mrp: 139999, sellPrice: 124999, tag: "Top Rated" },
    { id: 3, type: "mobile", name: "OnePlus 12", mrp: 64999, sellPrice: 59999, tag: "Value for Money" },
    { id: 4, type: "mobile", name: "Google Pixel 8 Pro", mrp: 106999, sellPrice: 94999, tag: "Best Camera" },
    { id: 5, type: "mobile", name: "Xiaomi 14 Ultra", mrp: 99999, sellPrice: 89999, tag: "Super Sale" },
    { id: 6, type: "mobile", name: "Vivo X100 Pro", mrp: 89999, sellPrice: 79999, tag: "New Launch" },
    { id: 7, type: "mobile", name: "Realme GT 6", mrp: 44999, sellPrice: 39999, tag: "Budget Flagship" },
    { id: 8, type: "mobile", name: "Motorola Edge 50 Ultra", mrp: 59999, sellPrice: 54999, tag: "Slim & Stylish" },
    { id: 9, type: "mobile", name: "Nothing Phone (2)", mrp: 49999, sellPrice: 37999, tag: "Great Discount" },
    { id: 10, type: "mobile", name: "iQOO 12 5G", mrp: 59999, sellPrice: 52999, tag: "Gaming Beast" },

    // === LAPTOPS ===
    { id: 11, type: "laptop", name: "Apple MacBook Air M3", mrp: 114900, sellPrice: 104900, tag: "Premium Choice" },
    { id: 12, type: "laptop", name: "ASUS ROG Strix G16", mrp: 144990, sellPrice: 129990, tag: "Ultimate Gaming" },
    { id: 13, type: "laptop", name: "HP Pavilion 15", mrp: 67999, sellPrice: 58999, tag: "Best Seller" },
    { id: 14, type: "laptop", name: "Dell Inspiron 14", mrp: 74999, sellPrice: 66499, tag: "Student Choice" },
    { id: 15, type: "laptop", name: "Lenovo IdeaPad Slim 3", mrp: 48999, sellPrice: 39999, tag: "Top Discount" },
    { id: 16, type: "laptop", name: "Acer Predator Helios 16", mrp: 179999, sellPrice: 154999, tag: "Heavy Performance" },
    { id: 17, type: "laptop", name: "Samsung Galaxy Book4", mrp: 88990, sellPrice: 79990, tag: "Super Light" },
    { id: 18, type: "laptop", name: "MSI Cyborg 15", mrp: 82990, sellPrice: 69990, tag: "Budget Gaming" },
    { id: 19, type: "laptop", name: "Microsoft Surface Laptop 5", mrp: 132999, sellPrice: 118999, tag: "Business Class" },
    { id: 20, type: "laptop", name: "LG Gram 16", mrp: 125000, sellPrice: 109999, tag: "Best Battery Life" }
];

// API Route to fetch all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Force Load Home Page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server successfully started on http://localhost:${PORT}`);
});
// Force Load Login Page (Agar login.html direct load na ho rahi ho)
app.get('/login.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});