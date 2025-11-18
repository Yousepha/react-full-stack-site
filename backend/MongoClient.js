import dotenv from "dotenv";
import { MongoClient, ServerApiVersion } from 'mongodb';

// Load environment variables from .env file
dotenv.config();
const uri = process.env.STRING_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

export async function connectDB() {
    try {
        await client.connect();
        console.log("MongoDB connecté !");
    } catch (err) {
        console.error("Erreur de connexion MongoDB :", err);
    }
}

export { client };