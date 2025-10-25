import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({

    email:{
        type:String,
        trim:true,
        unique:true
    }
}, {
    timestamps:true
})

const User = mongoose.model('users', userSchema);
export default User