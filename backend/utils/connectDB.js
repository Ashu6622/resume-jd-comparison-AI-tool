import mongoose from 'mongoose';

async function connectDB(){
    try{
            await mongoose.connect('mongodb://localhost:27017/resume-analyser');
            console.log('Connected DB');
    }
    catch(error){
        throw new Error(error.message);
    }
}

export default connectDB;