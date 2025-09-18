import githubAuthRouter from "./controllers/githubAuth";
import session from "express-session";
import passport  from "passport";
import express from "express";
import mongoose from "mongoose";

const PORT = process.env.PORT;

mongoose.connect(process.env.MONGO_URI || "", { dbName: "your-db-name" });

const app = express();



app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET || "supersecret",
    resave : false,
    saveUninitialized : false,
}));

app.use(passport.initialize());
app.use(passport.session());

app.use("/auth/github", githubAuthRouter);




app.listen(PORT, () => {
    console.log("The server is running on the port ", PORT);
});