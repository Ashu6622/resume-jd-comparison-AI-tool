import Groq from 'groq-sdk';
import dotenv from "dotenv";

const groq = new Groq({ apiKey: process.env.GROK_API_KEY });

export async function AnalyseResume(text, resumeText ){
        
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

export async function generateQuestions(jdContent){

    const completions = await groq.chat.completions.create({
          model: "llama-3.3-70b-versatile",
          temperature:0,
          messages: [{
                role:'system',
                content:'You are the Interview Questions Gnerator You will provided job description from which u have to look for tech skills mention in the job description and from that u have to give the most important interview questions of the topics mentions in skill and if there is experience mention in the Job description and generate the question according to that experience level and also provides the answers to all the questions , provided the data to user in very good format use proper line breaks ans also use bold font-style where ever needed'
            },
            {
                role:'user',
                content: `Give me exaclty 50 (fifty) most important interview Questions of these provided topics look in the skill section and provide the questions based on the tech skills mentioned and also provide the answers to all the questions with good examples follow the better.
                Questions : ${jdContent}`
                            
            }
            ], 
         
    })

    return completions.choices[0].message.content;

} 
