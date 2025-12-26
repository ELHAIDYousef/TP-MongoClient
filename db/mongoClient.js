const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let db;

async function connectDB() {
    try {
        await client.connect();
        console.log("✅ Connecté avec succès à MongoDB");
        db = client.db(process.env.DB_NAME);
        return db;
    } catch (error) {
        console.error("❌ Erreur de connexion MongoDB:", error);
        process.exit(1);
    }
}

function getDb() {
    if (!db) throw new Error("La base de données n'est pas initialisée. Appelez connectDB d'abord.");
    return db;
}

module.exports = { connectDB, getDb };