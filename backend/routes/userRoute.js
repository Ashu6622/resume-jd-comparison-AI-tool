import express from 'express';
import {userRegister, verifyOtp} from '../controllers/userControllers.js'

const router = express.Router();

router.post('/user-login',  userRegister)
router.post('/verify-otp', verifyOtp)

export default router