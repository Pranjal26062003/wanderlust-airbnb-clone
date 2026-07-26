const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
require("dotenv").config();

const MONGO_URL = process.env.ATLASDB_URL;

main()
.then(() => {
    console.log("connected to DB");
})
.catch(err => {
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj, 
        owner:"66dbbf61879b9f2474515d6a",
    }));
    await Listing.insertMany(initData.data);
    console.log("Data was initialized");
};

initDB();