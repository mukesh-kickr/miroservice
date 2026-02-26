import mongoose, { Document, Schema } from "mongoose";
export interface Iuser extends Document{
    name: string,
    email:string
}

const userSchema = new Schema<Iuser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        lowercase: true,
        required: true
    }
})

const User = mongoose.model<Iuser>("User", userSchema);
export default User