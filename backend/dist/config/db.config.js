"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const connectToMongo = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("No connection String found!");
        }
        await mongoose_1.default.connect(process.env.MONGO_URI);
        console.log("Connected to mongoose");
    }
    catch (err) {
        console.log("Error caught : ", err);
        throw err;
    }
};
exports.default = connectToMongo;
//# sourceMappingURL=db.config.js.map