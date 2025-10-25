import express from 'express';
import {userRegister, verifyOtp, saveUserData} from '../controllers/userControllers.js'

const router = express.Router();

router.post('/user-login',  userRegister)
router.post('/verify-otp', verifyOtp)
router.post('/save-user-email', saveUserData);

export default router