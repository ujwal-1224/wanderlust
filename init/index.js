require("dotenv").config();
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");
const initData = require("./data.js");

const MONGO_URL = process.env.ATLASDB_URL;

if (!MONGO_URL) {
    console.error("ATLASDB_URL is not set. Copy .env.example to .env and fill in the values.");
    process.exit(1);
}

main()
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => { console.error(err); process.exit(1); });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const sampleCoords = [
    [-118.4912, 34.0195], [-74.006, 40.7128],   [-106.8175, 39.1911],
    [11.2558, 43.7696],   [-122.6765, 45.5231],  [-86.8515, 21.1619],
    [-120.0324, 39.0968], [-118.2437, 34.0522],  [7.5586, 46.0207],
    [34.8888, -2.3333],   [4.9041, 52.3676],     [178.065, -17.7134],
    [-1.8904, 51.8330],   [-71.0589, 42.3601],   [115.1889, -8.4095],
    [-115.5708, 51.1784], [-80.1918, 25.7617],   [98.3923, 7.8804],
    [-4.2026, 57.4778],   [55.2708, 25.2048],    [-110.0, 47.0],
    [25.3103, 37.4467],   [-84.0907, 9.7489],    [-79.9311, 32.7765],
    [139.6917, 35.6895],  [-71.5724, 43.9745],   [73.5093, 4.1755],
    [-106.8175, 39.1911], [-84.0907, 9.7489],
];

const categories = [
    "Beach", "City", "Mountain", "City", "Mountain",
    "Beach", "Lake", "City", "Mountain", "Farm",
    "City", "Beach", "Mountain", "City", "Beach",
    "Mountain", "City", "Beach", "Mountain", "City",
    "Mountain", "Beach", "Camping", "City", "City",
    "Lake", "Beach", "Mountain", "Beach",
];

const initDB = async () => {
    // Find first available user to assign as owner
    const firstUser = await User.findOne({});
    const ownerId = firstUser ? firstUser._id : null;

    await Listing.deleteMany({});

    const enriched = initData.data.map((obj, i) => ({
        ...obj,
        owner: ownerId,
        geometry: {
            type: "Point",
            coordinates: sampleCoords[i] || [0, 0],
        },
        category: categories[i] || null,
    }));

    await Listing.insertMany(enriched);
    console.log(`Seeded ${enriched.length} listings${ownerId ? ` with owner: ${firstUser.username}` : " (no owner — create a user first)"}`);
    mongoose.connection.close();
};

initDB();
