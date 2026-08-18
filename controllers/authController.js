
import { registerUserValidation, loginUserValidation } from '../helperFunctions/validation.js'
import { reqResponse } from '../Utility/reqResponse.js';
import { User } from '../models/User.js';
import { sendEmail } from '../helperFunctions/sendEmail.js';
import bcrypt from 'bcryptjs';
import generateToken from '../helperFunctions/jwtTokenGenerator.js';

// Register new User

export const registerUser = async (req, res) => {

    // 1. getting the data 
    // 2. validation checks 
    // 3. check if user already exists. 
    // 4. Store the user in db
    // 5. send the response 

    try {

        // 1. 
        const { username, email, password } = req.body;


        // 2.
        const validationResult = registerUserValidation(req.body);
        if (validationResult?.status == 400) {
            // response to the user 
            // making an UserResponse...
            reqResponse(validationResult.status, validationResult.message, res);
            return

        }

        // 3. 
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            reqResponse(400, "User already exists with this email", res);
            return;
        }



        //4. 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
        });

        // 5. 
        return reqResponse(201, "User Created Successfully", res);



    } catch (error) {
        console.log("error in registerUser : ", error);
        reqResponse(500, "Internal Server Error", res);
    }

}

export const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body;

        //validation
        const validationResult = loginUserValidation(req.body);
        if (validationResult?.status == 400) {
            reqResponse(validationResult.status, validationResult.message, res)
            return;
        }

        // checking if the email is registered
        const user = await User.findOne({ email });
        if (!user) {
            reqResponse(400, "Invalid email or password", res);
            return;
        }

        // comparing password
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            reqResponse(400, "Invalid email or password", res);
            return;
        }

        // Generate JWT Token
        const token = generateToken(user._id);

        // Send back the response
        reqResponse(200, "User Logged in Sucessfully", res, token);
        return;
    } catch (error) {
        console.log("error in loginUser : ", error);
        reqResponse(500, "Internal Server Error", res);
    }


}

export const forgotPassword = async (req, res) => {

    try {
        const { email } = req.body;

        if (!email.trim()) {
            reqResponse(400, "Email is required", res);
            return;
        }

        // check user exist of this email
        const user = await User.findOne({ email });
        if (!user) {
            reqResponse(400, "No user is corresponding to this email", res);
            return;
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // seting otp in db 
        user.resetOtp = otp;

        const otpExpires = new Date(Date.now() + 10 * 60 * 1000);

        user.otpExpiry = otpExpires;
        await user.save();

        // send the otp to user Email 
        await sendEmail({
            to: user.email,
            subject: "Password Reset OTP",
            text: `Your OTP for resetting your password is: ${otp}. It will expire in 10 minutes.`
        });

        return reqResponse(200, "OTP sent successfully to you email", res);

    } catch (error) {

        console.log("Internal Server Error", error);
        reqResponse(500, "Internal Server Error", res);

    }

}

export const resetPassword = async (req, res) => {

    try {
        const { otp, email, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return reqResponse(400, "Email , OTP , and new password are required", res);
        }

        // user find by email
        const user = await User.findOne({ email });
        if (!user) {
            reqResponse(400, "User not found ", res);
            return;
        }

        // checking the otp match
        if (!user.resetOtp || user.resetOtp !== otp) {
            reqResponse(400, "Invalid OTP", res);
            return;
        }

        // checking about expiry
        if (new Date() > user.otpExpiry) {
            reqResponse(400, "OTP has expired.Please request another OTP.", res);
            return;
        }

        // hashing the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // password update , clear Otp fields
        user.password = hashedPassword
        user.resetOtp = undefined
        user.otpExpiry = undefined
        await user.save();

        return reqResponse(200, "Password reset successfully", res);

    } catch (error) {
        console.log("error in reset Password : ", error);
        return reqResponse(500, "Internal Server Error", res);
    }



}

export const logoutUser = async (req, res) => {
    try {
        return res.clearCookie("token").json({ message: "Logged out successfully" });
    } catch (error) {
        console.log("error in logoutUser : ", error);
        return reqResponse(500, "Internal Server Error", res);
    }
}



// pending  : fogot pass , reset pass , delete account



