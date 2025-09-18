"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
// 2. Define the schema
const userSchema = new mongoose_1.default.Schema({
    email: {
        type: String,
        lowercase: true,
        trim: true,
        required: true,
    },
    // accountId can be Google Id, Facebook Id, GitHub Id etc.
    accountId: {
        type: String,
    },
    name: {
        type: String,
        trim: true,
    },
    photoURL: {
        type: String,
    },
    provider: {
        type: String,
    },
}, {
    timestamps: true,
});
const User = mongoose_1.default.model("User", userSchema);
exports.default = User;
//# sourceMappingURL=userModel.js.map