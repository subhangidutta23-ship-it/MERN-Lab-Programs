import { MongoClient } from "mongodb";
import fs from "fs";

const url = "mongodb://localhost:27017";

const data = JSON.parse(
    fs.readFileSync("data.json")
);

const client = new MongoClient(url);

async function run() {

    await client.connect();

    console.log("Connected successfully");

    const db = client.db("usermanaged");

    const collection =
        db.collection("transactions");

    for (const doc of data) {

        await collection.updateOne(
            { _id: doc._id },
            { $set: doc },
            { upsert: true }
        );
    }

    console.log("Upsert completed");

    client.close();
}

run();