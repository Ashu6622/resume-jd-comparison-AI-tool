import {createContext} from 'react';
import {signInWithPopup} from "firebase/auth";
import {auth , provider} from '../firebase/firebase'
import {useState, useEffect} from 'react'
// import {useNavigate} from 'react-router-dom';


export const MyContext = createContext();

function ContextApi({children}){

    const [userEmail, setUserEmail] = useState('');
    const [showOtpModal, setShowOtpModal] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loadingStates, setLoadingStates] = useState({
        otpVerifyLoading:false,
        userLoginLoading:false,
    })

    // const navigate = useNavigate();
    
    async function handleUserLogin(e){

        try{
            setLoadingStates((prev)=> ({...prev, userLoginLoading:true}))
            e.preventDefault();

            const response = await fetch(`http://localhost:5050/api/register/user-login`, {
                method:'POST',
                headers: {
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({userEmail})
            })
            const result = await response.json();
            if(result.success){
                setShowOtpModal(true)
            }

        }
        catch(error){
            console.log(error);
        }
        finally{
            setLoadingStates((prev)=> ({...prev, userLoginLoading:false}));
            setUserEmail('');
        }
      
    }



    async function handleGoogleSignIn(){

        try {

            const result = await signInWithPopup(auth, provider);
            // console.log("User Info:", result.user);
            // console.log(result.user.emailVerified);

            // save the email in the database
            if(result.user.emailVerified){
                const response2 = await fetch(`http://localhost:5050/api/register/save-user-email`, {
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body: JSON.stringify({userEmail:result.user.email})
                })
                const result2 = await response2.json();
                console.log(result2);

                window.location.replace('/upload-doc')
            }
            else{
                console.log('Verification Failed')
            }
            
          } 
          catch (error) {
            console.error("Google Login Error:", error);
          }
    }



    // Otp Veofication
    async function handleOtpVerification(e){

        e.preventDefault();
        setLoadingStates((prev)=>{
            return {
                ...prev, otpVerifyLoading:true
            }
        })

        try{

            const otpValue = otp.join('');
            if (otpValue.length === 6) {
            console.log(otpValue);
            const response = await fetch(`http://localhost:5050/api/register/verify-otp`, {
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body: JSON.stringify({otp:otpValue})
            })

                const result = await response.json();
                console.log(result);
                

                if(!result.success){
                    alert('Invalid OTP. Please try again.');
                    return;
                }

                // save the email to the database 

                const response2 = await fetch(`http://localhost:5050/api/register/save-user-email`, {
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body: JSON.stringify({userEmail:result.data})
                })
                const result2 = await response2.json();
                console.log(result2);

                setOtp(['', '', '', '', '', '']);
                setShowOtpModal(false);
                
                window.location.replace('/upload-doc')
            }

        }
        catch(error){
            console.log(error)
        }
        finally{
            setLoadingStates((prev)=> ({...prev, otpVerifyLoading:false}));
        }

    };

    const handleClose = () => {
        setOtp(['', '', '', '', '', '']);
        setShowOtpModal(false)
    };

    async function generateQuestions(){
            try{
                const response = await fetch(`http://localhost:5050/get-interview-questions`);
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                window.open(url, '_blank');
            }
            catch(error){
                console.log(error)
            }
    }


    return(
        <MyContext.Provider value={{handleGoogleSignIn, handleUserLogin, setUserEmail, userEmail, otp, setOtp, handleOtpVerification, handleClose, showOtpModal, loadingStates, generateQuestions}}>
            {children}
        </MyContext.Provider>
    )
}

export default ContextApi


