import Groq from 'groq-sdk';
import dotenv from "dotenv";

const groq = new Groq({ apiKey: process.env.GROK_API_KEY });

export async function AnalyseResume(jdText, resumeText){

     const completions = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          temperature:0,
          messages: [{
                role:'system',
                content:'You are a Smart Resume Analyser, and u are built for this task only, U will be getting the Resume data and Job Description Data, Firstly provided the Job summary from analysing the Job Description and also if the Job Description mention the work experience then highlight it separately, analyse the both the data very carefully and throughly special the skils section and, and your task will be compare both the data and tell the missing skills in the Resume and also suggest what all modification can be done to the Resume according to the Job Decription provided also provided the percentage by how much the Resume match with the Job Description, provided the answer in very good format use proper line breaks ans also use bold font-style where ever needed, and also provide the new percentage that will be achieved after updating the Resume '
            },
            {
                role:'user',
                content: `Compare this Resume and Job Description. 
                            Give a percentage match and list missing skills, and 
                            also suggest the changes to be done in the Resume and elaborate all the things nicely.
                            Resume: ${resumeText}
                            Job Description: ${jdText}`
            }
            ], 
         
    })

    return completions.choices[0].message.content;

}

export async function TestAnalyser(text, resumeText ){
        
    const completions = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          temperature:0,
          messages: [{
                role:'system',
                content:'You are a Smart Resume Analyser, and u are built for this task only, U will be getting the Resume data and Job Description Data, Firstly provided the Job summary from analysing the Job Description , and then analyse the both the data very carefully and throughly special the skils section, and your task is to  compare both the data and list all the missing skills and also list all the matching skills of Resume with Job Description and also suggest what all modification can be done to the Resume according to the Job Decription to increase the percentafe of matching also provided the percentage by how much the Resume matches with the Job Description, and also provide the new percentage that will be achieved after updating the Resume, provided the answer in very good format use proper line breaks ans also use bold font-style where ever needed,  and always follow this format to answer'
            },
            {
                role:'user',
                content: `Compare this Resume and Job Description. 
                            Give a percentage match and list missing skills in detail and also the list of matching skills, and 
                            also suggest the changes to be done in the Resume and elaborate all these things nicely, and always follow this format to answer.
                            Resume: ${resumeText}
                            Job Description: ${text}`
            }
            ], 
         
    })

    return completions.choices[0].message.content;
}
