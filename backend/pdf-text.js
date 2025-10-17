import fs from 'fs';
import {pdf} from 'pdf-parse';


export async function PDFReader(path){
    
    try{
        // Load the PDF file into a buffer
        const dataBuffer = fs.readFileSync(`./uploads/${path}`);
    
        // Parse the PDF
        const data = await pdf(dataBuffer);
        return data.text;
    }
    catch(error){
        console.log(error.message)
    }

}