import { client } from "./MongoClient.js";

export async function getPosts(_, res) {
    try {
        const results = await client
            .db("blog")
            .collection("posts")
            .find()
            .toArray();

        res.status(200).send(results);
    } catch (error) {
        console.error(error);
        res.status(500).send("Erreur serveur");
    }
}

export async function insertPost(req, res) {
    try {
        const result = await client
            .db("blog")
            .collection("posts")
            .insertOne(req.body);

        const inserted = await client
            .db("blog")
            .collection("posts")
            .findOne({ _id: result.insertedId });

        res.status(201).send(inserted);
    } catch (error) {
        console.error(error);
        res.status(500).send("Erreur serveur");
    }
}