const listings = require("../models/listing");

module.exports.renderCategory = async (req, res) => {
    const category = req.params.category;
    const alisting = await listings.find({ category });
    res.render("listings/category.ejs", { category, alisting });
};
