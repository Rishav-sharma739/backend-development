export const reqResponse = (status, message, res, data = null) => {
    try {
        const isSuccess = status >= 200 && status < 300;

        const responsePayload = {
            success: isSuccess,
            message: message,
        };

        // Only attach data if it exists
        if (data !== null && data !== undefined) {
            responsePayload.data = data;
        }

        return res.status(status).json(responsePayload);
    } catch (error) {
        console.log("error in reqResponse : ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
