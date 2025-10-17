import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({

    report :{
        type:String
    }
},
{
    timestamp:true
})

const Report = mongoose.model('report', reportSchema);
export default Report;