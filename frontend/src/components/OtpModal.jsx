import { useRef, useContext } from 'react';
import './OtpModal.css';
import {MyContext} from '../context/ContextApi'

function OtpModal() {

    const {otp, setOtp, handleClose, showOtpModal, handleOtpVerification, loadingStates} = useContext(MyContext);
    
    const inputRefs = useRef([]);

    const handleChange = (index, value) => {
        if (!/^\d*$/.test(value)) return; // Only allow digits
        
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };
    

    if (!showOtpModal) return null;

    return (
        <div className="otp-overlay">
            <div className="otp-modal">
                <button className="close-btn" onClick={handleClose}>×</button>
                
                <h2>Enter OTP</h2>
                <p>We've sent a 6-digit code to your email</p>
                
                <form onSubmit={handleOtpVerification}>
                    <div className="otp-inputs">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={el => inputRefs.current[index] = el}
                                type="text"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="otp-input"
                            />
                        ))}
                    </div>
                    
                    <button 
                        type="submit" 
                        className="verify-btn"
                        disabled={otp.join('').length !== 6}
                    >
                        {loadingStates.otpVerifyLoading ? 'Verifying...': 'Verify Otp'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default OtpModal;