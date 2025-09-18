import express, { Request, Response } from "express";
const router = express.Router();

// Get current authenticated user
router.get("/me", (req: Request, res: Response) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    res.json(req.user);
  } else {
    res.status(401).json({ message: "Not authenticated" });
  }
});

// Logout route
router.get("/logout", (req, res) => {
  req.logout(() => res.redirect("/"));
});

export default router;