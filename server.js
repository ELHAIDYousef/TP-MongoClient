const express = require('express');
const { connectDB } = require('./db/mongoClient');
const productRoutes = require('./routes/products');
require('dotenv').config();

const app = express();
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    });
});