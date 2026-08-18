import { reqResponse } from "../Utility/reqResponse.js";
import jwt from 'jsonwebtoken'
import { User } from "../models/User.js";

export const protectRoute = async (req, res, next) => {

    try {

        let token;

        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return reqResponse(401, 'Not authorized, no token provided', res);
        }


        // decoding the token to get id
        const decodedId = jwt.verify(token, process.env.JWT_SECRET);


        const user = await User.findById(decodedId.id).select('-password'); // getting user from db excluding password

        if (!user) {
            return reqResponse(401, 'User not found , authorization denied', res);
        }

        req.user = user;
        next();

    } catch (error) {
        console.log('Error in auth middleware:', error.message);
        return reqResponse(401, 'Not authorized, token failed or expired', res);
    }
}

