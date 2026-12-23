import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type : String,
            required :[ true , "username is required"],
            unique : [true , " Name is already taken"]
        },

        email:{
            type : String,
            required :[ true , "email is required"],
            unique : [true , " enter accurate email"]
        },
        password:{
            type : String,
            required :[ true , "Password is required"],
        }
    }
)

const userModel = mongoose.Model("users" ,  userSchema)

export default userModel;