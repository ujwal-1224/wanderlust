const listings = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
    const allListing = await listings.find({});
    res.render("listings/index.ejs", { allListing });
};

module.exports.rendernewForm = (req, res) => {
    res.render("listings/form.ejs");
};

module.exports.showsallListings = async (req, res) => {
    let { id } = req.params;
    const listing = await listings
        .findById(id)
        .populate({ path: "reviews", populate: { path: "author" } })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested does not exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.rendereditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await listings.findById(id);
    if (!listing) {
        req.flash("error", "Listing you requested does not exist");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_150,h_100");
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await listings.findByIdAndUpdate(id, { ...req.body.listing });

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }

    // Update geometry if location changed
    if (req.body.listing.location) {
        try {
            let response = await geocodingClient
                .forwardGeocode({ query: req.body.listing.location, limit: 1 })
                .send();
            if (response.body.features.length > 0) {
                listing.geometry = response.body.features[0].geometry;
                await listing.save();
            }
        } catch (e) {
            console.log("Geocoding error on update:", e.message);
        }
    }

    req.flash("success", "Listing updated successfully");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    await listings.findByIdAndDelete(id);
    req.flash("success", "Listing deleted");
    res.redirect("/listings");
};

module.exports.createListing = async (req, res, next) => {
    let geometry = { type: "Point", coordinates: [77.2090, 28.6139] }; // Default coordinates (New Delhi)
    try {
        let response = await geocodingClient
            .forwardGeocode({ query: req.body.listing.location, limit: 1 })
            .send();
        if (response && response.body && response.body.features && response.body.features.length > 0) {
            geometry = response.body.features[0].geometry;
        }
    } catch (e) {
        console.error("Geocoding error during create:", e.message);
    }

    if (!req.file) {
        req.flash("error", "Please upload an image");
        return res.redirect("/listings/new");
    }

    let url = req.file.path;
    let filename = req.file.filename;

    let newListing = new listings(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };
    newListing.geometry = geometry;

    await newListing.save();
    req.flash("success", "New listing created successfully");
    res.redirect("/listings");
};
