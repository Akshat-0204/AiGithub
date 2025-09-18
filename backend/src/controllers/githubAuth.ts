import express, { Request, Response } from "express";
import passport from "passport";
import dotenv from "dotenv";
import { Strategy as GitHubStrategy, Profile } from "passport-github2";
import User, { IUser } from "../models/userModel";

dotenv.config();

const router = express.Router();

// Serialize user for session support
passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

// Deserialize user
passport.deserializeUser(async (id: string, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});

// GitHub Strategy
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.CLIENT_ID || "",
      clientSecret: process.env.CLIENT_SECRET || "",
      callbackURL: process.env.CALLBACK_URL || "",
    },
    async (
      accessToken: string,
      refreshToken: string,
      profile: Profile,
      cb: (error: any, user?: any) => void
    ) => {
      try {
        const existingUser: IUser | null = await User.findOne({
          accountId: profile.id,
          provider: "github",
        });

        if (!existingUser) {
          console.log("Adding new user to Github DB");

          // ✅ Safely extract email (GitHub may return multiple or none)
        // ✅ Safely extract email (works even if profile.emails is undefined)
const email =
  profile?.emails?.[0]?.value || `${profile.username || "unknown"}@github.local`;
 // fallback if hidden

          const newUser = await User.create({
            accountId: profile.id,
            name: profile.username,
            provider: profile.provider,
            email: email, // ✅ required field included
          });

          return cb(null, newUser);
        } else {
          console.log("Github User already exists in DB");
          return cb(null, existingUser);
        }
      } catch (err) {
        return cb(err);
      }
    }
  )
);

// Redirecting user to Github for authentication
router.get(
  "/",
  passport.authenticate("github", {
    scope: ["user:email"], // ✅ ensures GitHub returns emails (if available)
  })
);

// For GitHub OAuth callback
router.get(
  "/callback",
  passport.authenticate("github", { failureRedirect: "/login" }),
  (req: Request, res: Response) => {
    // Successful Redirection
    res.redirect("/dashboard");
  }
);

// Logout route
router.get("/logout", (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/");
  });
});

export default router;
