const User = require("../models/user");

module.exports.rendersignUpForm = (req, res) => {
    res.render("user/signup.ejs");
};

module.exports.signUpUser = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;

        let existingUser = await User.findOne({
            $or: [
                { username: new RegExp("^" + username + "$", "i") },
                { email: new RegExp("^" + email + "$", "i") },
            ],
        });

        if (existingUser) {
            req.flash("error", "Username or email already exists. Please log in.");
            return res.redirect("/login");
        }

        let newUser = new User({ email, username });
        let registeredUser = await User.register(newUser, password);

        req.login(registeredUser, (err) => {
            if (err) return next(err);
            req.flash("success", "Welcome to Wonderlust!");
            res.redirect("/listings");
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.renderloginForm = (req, res) => {
    res.render("user/login.ejs");
};

module.exports.login = (req, res) => {
    req.flash("success", "Welcome back to Wonderlust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);
        req.flash("success", "Logged out successfully");
        res.redirect("/listings");
    });
};
