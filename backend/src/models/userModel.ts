import mongoose, { Document, Schema, Model } from "mongoose";

export interface IUser extends Document {
  email: string;
  accountId?: string;
  name?: string;
  photoURL?: string;
  provider?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// 2. Define the schema
const userSchema: Schema<IUser> = new mongoose.Schema(
  {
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

  },
  {
    timestamps: true, 
  }
);


const User: Model<IUser> = mongoose.model<IUser>("User", userSchema);

export default User;
