const { connectDB, getDb } = require('./db/mongoClient');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function seed() {
    try {
        await connectDB();
        const db = getDb();
        const collection = db.collection('products');

        console.log("📥 Récupération des données depuis DummyJSON...");
        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();

        // Nettoyage avant insertion
        await collection.deleteMany({});
        
        const result = await collection.insertMany(data.products);
        console.log(`✅ ${result.insertedCount} produits insérés avec succès !`);
        
        process.exit(0);
    } catch (error) {
        console.error("❌ Erreur lors du seeding:", error);
        process.exit(1);
    }
}

seed();