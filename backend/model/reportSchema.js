import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({

    report :{
        type:String
    }
},
{
    timestamps:true
})

const Report = mongoose.model('report', reportSchema);
export default Report;