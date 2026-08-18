
/// i am worry aboout the token concepts : ..........

import jwt from 'jsonwebtoken';

const generateToken = (id) => {
    return jwt.sign(
        {
            id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: '1d' // 1day
        }
    );
};

export default generateToken;
