import nodemailer from "nodemailer";
import otpGenerator from "otp-generator";
import User from '../model/userSchema.js'
// import client from '../redisDB/redis.js'

const transporter = nodemailer.createTransport({
  service: "gmail",
  secure:"true",
  host:"smtp.gmail.com",
  auth: {
    user: "rashu2879@gmail.com",
    pass: "gzltidtialvzxaee",
  },
});


let otpStore = {};


function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}


// Send OTP
async function sendOTP(email, otp) {
    
    return await transporter.sendMail({
    from: 'rashu2879@gmail.com',
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is ${otp}. It will expire in 5 minutes.`,
  });
}


export async function userRegister(req, res){

    try{

        const {userEmail} = req.body;
        
        if(!userEmail){
            return res.json({statusCode:400, success:false})
        }

        // generate the token and check the token
        const otp = generateOTP();
        otpStore['auth'] = {otp, email:userEmail};
        // console.log(otpStore);

        // send the otp 
        const response = await sendOTP(userEmail, otp);
        // console.log(response);

        res.json({success:true, statusCode:200, message: "OTP sent successfully" });

    }
    catch(error){
        console.log(error.message);
    }

}

export async function verifyOtp(req, res){

    try{
        const {otp} = req.body;
        console.log(otp);
        if(!otp){
          return res.json({message:'Invalid Input', success:false, statusCode:400})
        }

        if(otp !== otpStore['auth'].otp){
          return res.json({message:'Invalid OTP', success:false, statusCode:400})
        }
        
        return res.json({message:'OTP Verified Successfully', success:true, statusCode:200, data:otpStore['auth'].email})
    }
    catch(error){
        console.log(error);
    }
}


export async function saveUserData(req, res){

  try{
        const {userEmail} = req.body;

        if(!userEmail){
            return res.json({message:'Invalid Input', success:false, statusCode:400})
        }

        // check if the email is already exit then do not save

        const emailExit = await User.findOne({email:userEmail});

        if(emailExit){
            return res.json({success:true, statusCode:200, message:'email exit'})
        }

        // if not exit then save the email

        await User.create({email:userEmail});

        await client.setEx('prdt-list' , 60 * 5 , JSON.stringify(prdtlist));
        return res.json({message:'user data saved', success:true, statusCode:201});

  }
  catch(error){
    console.log(error);
  }
}

export async function checkAuthication(req, res){

      try{
          // check in the redisDB

      }
      catch(error){
        console.log(error);
      }
}





