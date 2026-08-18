import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(

    {
        username: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            unique: true
        },

        password: {
            type: String,
            required: [true, 'Password is requied'],
            minlength: [6, 'Password must be at least 6 characters'],
        },


        resetOtp: {
            type: String,

        },
        otpExpiry: {
            type: Date
        }
    },
    {
        timestamps: true,
    }
);

const profileSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true
        },

        fullName: String,
        phoneNumber: String,
        profilePicture: String,
        gender: String
    },
    {
        timestamps: true,
    }
)


export const User = mongoose.model('User', userSchema);
export const Profile = mongoose.model('Profile', profileSchema);


