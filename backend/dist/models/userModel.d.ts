import { Document, Model } from "mongoose";
export interface IUser extends Document {
    email: string;
    accountId?: string;
    name?: string;
    photoURL?: string;
    provider?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
declare const User: Model<IUser>;
export default User;
//# sourceMappingURL=userModel.d.ts.map