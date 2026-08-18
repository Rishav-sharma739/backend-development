
import { ValidationResponse } from "../Utility/validationResponse.js";

export const registerUserValidation = (data) => {

    const { username, email, password } = data;

    if (!username || !email || !password) {
        return ValidationResponse(400, "please fill all the fields")
    }
    if (password.length < 6) {
        return ValidationResponse(400, "password must be at least 6 characters")
    }

}


export const loginUserValidation = (data) => {
    const { email, password } = data;

    if (!email || !password) return ValidationResponse(400, "Please fill all the required fields");

}