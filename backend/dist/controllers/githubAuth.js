"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const passport_1 = __importDefault(require("passport"));
const dotenv_1 = __importDefault(require("dotenv"));
const passport_github2_1 = require("passport-github2");
const userModel_1 = __importDefault(require("../models/userModel"));
dotenv_1.default.config();
const router = express_1.default.Router();
// Serialize user for session support
passport_1.default.serializeUser((user, done) => {
    done(null, user.id);
});
// Deserialize user
passport_1.default.deserializeUser(async (id, done) => {
    try {
        const user = await userModel_1.default.findById(id);
        done(null, user);
    }
    catch (err) {
        done(err);
    }
});
// GitHub Strategy
passport_1.default.use(new passport_github2_1.Strategy({
    clientID: process.env.CLIENT_ID || "",
    clientSecret: process.env.CLIENT_SECRET || "",
    callbackURL: process.env.CALLBACK_URL || "",
}, async (accessToken, refreshToken, profile, cb) => {
    try {
        const existingUser = await userModel_1.default.findOne({
            accountId: profile.id,
            provider: "github",
        });
        if (!existingUser) {
            console.log("Adding new user to Github DB");
            // ✅ Safely extract email (GitHub may return multiple or none)
            // ✅ Safely extract email (works even if profile.emails is undefined)
            const email = profile?.emails?.[0]?.value || `${profile.username || "unknown"}@github.local`;
            // fallback if hidden
            const newUser = await userModel_1.default.create({
                accountId: profile.id,
                name: profile.username,
                provider: profile.provider,
                email: email, // ✅ required field included
            });
            return cb(null, newUser);
        }
        else {
            console.log("Github User already exists in DB");
            return cb(null, existingUser);
        }
    }
    catch (err) {
        return cb(err);
    }
}));
// Redirecting user to Github for authentication
router.get("/", passport_1.default.authenticate("github", {
    scope: ["user:email"], // ✅ ensures GitHub returns emails (if available)
}));
// For GitHub OAuth callback
router.get("/callback", passport_1.default.authenticate("github", { failureRedirect: "/login" }), (req, res) => {
    // Successful Redirection
    res.redirect("/dashboard");
});
// Logout route
router.get("/logout", (req, res, next) => {
    req.logout(function (err) {
        if (err)
            return next(err);
        res.redirect("/");
    });
});
exports.default = router;
//# sourceMappingURL=githubAuth.js.map