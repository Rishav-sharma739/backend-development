import { Profile } from '../models/User.js';
import { reqResponse } from '../Utility/reqResponse.js';
import { uploadToCloudinary } from '../helperFunctions/cloudinaryUpload.js';

// profile Creation(done) and update Profile(pending)
export const profileCreation = async (req, res) => {
    try {

        const { fullName, phoneNumber, profilePicture, gender } = req.body;

        if (!fullName || !phoneNumber || !gender) {
            return reqResponse(400, "Full name , phoneNumber , gender are required", res);
        }

        let profileImageUrl = "";

        if (req.file) {
            const cloudinaryResult = await uploadToCloudinary(req.file.path, "users");

            profileImageUrl = cloudinaryResult.secure_url;
        }





        const newUser = await Profile.create({
            user: req?.user?._id || null,
            fullName,
            phoneNumber,
            gender,
            profilePicture: profileImageUrl || null
        })

        const populatedProfile = await newUser.populate('user', 'username email');

        return reqResponse(201, "Profile created successfully", res, populatedProfile);



    } catch (error) {
        console.log("error in profileCreation : ", error);
        return reqResponse(500, "Internal Server Error", res);
    }
}

// view profile(pending)
export const getProfile = async (req, res) => {

}

// delete profile(pending)
export const deleteProfile = async (req, res) => {

}

