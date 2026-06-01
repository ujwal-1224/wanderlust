const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const listings = require("../models/listing");

router.get("/", async (req, res) => {
    const nameQuery = req.query.q || "";
    if (!nameQuery.trim()) {
        return res.redirect("/listings");
    }
    const results = await listings.find({
        $or: [
            { location: new RegExp(nameQuery, "i") },
            { title: new RegExp(nameQuery, "i") },
            { country: new RegExp(nameQuery, "i") },
        ],
    });
    res.render("listings/search.ejs", { results, query: nameQuery });
});

module.exports = router;
