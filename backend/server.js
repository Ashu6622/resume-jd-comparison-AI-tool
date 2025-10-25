import express from 'express';
import dotenv from 'dotenv';
import {uploadCombined} from './multer.js';
import {extractTextImage} from './image-text.js'
import {PDFReader} from './pdf-text.js'
import {AnalyseResume, generateQuestions} from './llm-setup.js'
import connectDB from './utils/connectDB.js'
import Report from './model/reportSchema.js'
import userRoute from './routes/userRoute.js'
import PDFDocument from 'pdfkit';

import cors from 'cors'
const app = express();

app.use(cors())
dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


let jdContent = ""
let resumeContent = ""


async function handleJD(req, res, next){
   if (req.files && req.files['jd-images']) {
       jdContent = await extractTextImage(req.files['jd-images']);
   } else {
      console.log('JD-> No JD images uploaded');
   }
   next();
}

async function handleResume(req, res, next){
    if (req.files && req.files['resume-pdf'] && req.files['resume-pdf'][0]) {
        resumeContent = await PDFReader(req.files['resume-pdf'][0].filename);
    } else {
       console.log('Resume-> No resume PDF uploaded');
    }
    next();
}
async function handleJDPDF(req, res, next){
    if (req.files && req.files['jd-pdf'] && req.files['jd-pdf'][0]) {
        jdContent = await PDFReader(req.files['jd-pdf'][0].filename);
    } else {
       console.log('JD-> No JD PDF uploaded');
    }
    next();
}


app.post('/image-format', uploadCombined.fields([{name: 'jd-images', maxCount: 5}, {name: 'resume-pdf', maxCount: 1}]), handleJD, handleResume, async (req, res)=>{

    try{
        const data = await AnalyseResume(jdContent, resumeContent);
        const result = await Report.create({report:data});
        return res.json({data:result, success:true, statusCode:200});
    }
    catch(error){
        console.log(error);
        return res.json({success:false, statusCode:500, message:'Server Error'})
    }
})



app.post('/pdf-format', uploadCombined.fields([{name: 'jd-pdf', maxCount: 1}, {name: 'resume-pdf', maxCount: 1}]), handleJDPDF, handleResume, async (req, res)=>{

    try{
        let data = await AnalyseResume(jdContent, resumeContent);
        const result = await Report.create({report:data});
        return res.json({data:result, success:true, statusCode:200});
    }
    catch{
        console.log(error);
        return res.json({success:false, statusCode:500, message:'Server Error'})
    }
})


app.post('/text-format', uploadCombined.fields([{name: 'resume-pdf', maxCount: 1}]), handleResume, async (req, res)=>{

    try{    
            const JDtext = req.body['jd-text'];
            // console.log('JD Text:', JDtext);

            if(!JDtext || JDtext === ""){
                return res.json({message:'Invalid Input'});
            }

            jdContent = JDtext

            let data = await AnalyseResume(jdContent, resumeContent);
            const result = await Report.create({report:data});
            return res.json({data:result, success:true, statusCode:200});
    }
    catch(error){
        console.log(error);
        return res.json({success:false, statusCode:500, message:error.message})
    }
})


// get all the Qustions

app.get('/get-interview-questions', async(req, res)=>{
    try{
        let result = await generateQuestions(jdContent);
        
        const doc = new PDFDocument();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="interview-questions.pdf"');
        
        doc.pipe(res);
        
        doc.fontSize(20).text('Interview Questions', { align: 'center' });
        doc.moveDown();
        
        const lines = result.split('\n');
        lines.forEach(line => {
            if (line.trim()) {
                if (line.includes('**') && line.includes('Section')) {
                    doc.fontSize(16).text(line.replace(/\*\*/g, ''), { underline: true });
                } else if (line.match(/^\d+\./)) {
                    doc.fontSize(12).text(line, { indent: 20 });
                } else {
                    doc.fontSize(10).text(line, { indent: 40 });
                }
                doc.moveDown(0.5);
            }
        });
        
        doc.end();
    }
    catch(error){
        console.log(error);
        res.status(500).json({success:false, message:'Error generating PDF'});
    }
})

app.get('/get-report/:id', async(req, res)=>{
    try{
            const {id} = req.params;
            const reportData = await Report.findById(Object(id));
            return res.json({success:true, statusCode:200, data:reportData});
    }
    catch(error){
        console.log(error);
        return res.json({statusCode:500, success:false, message:'Server Error'});
    }
})

app.delete('/delete-report/:id', async(req, res)=>{

    try{
        const {id} = req.params;
        await Report.findByIdAndDelete(id);
        return res.json({success:true, statusCode:200, message:'Deleted'})

    }
    catch(error){
        console.log(error);
        return res.json({statusCode:500, success:false, message:'Server Error'});
    }
})

app.use('/api/register', userRoute);



async function connectServer(){

    try{
            await connectDB();
            app.listen(5050, (error)=>{
                if(error){
                    throw new Error(error.message);
                }
                console.log("Server is running on port 5050");
            })
    }
    catch(error){
            console.log(error.message);
            process.exit(1)
    }
}

connectServer();

