"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
// Get current authenticated user
router.get("/me", (req, res) => {
    if (req.isAuthenticated && req.isAuthenticated()) {
        res.json(req.user);
    }
    else {
        res.status(401).json({ message: "Not authenticated" });
    }
});
// Logout route
router.get("/logout", (req, res) => {
    req.logout(() => res.redirect("/"));
});
exports.default = router;
//# sourceMappingURL=auth.js.map