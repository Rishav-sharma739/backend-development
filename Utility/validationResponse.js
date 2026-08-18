

export const ValidationResponse = (status, message, errorCode) => {

    return {
        status: status,
        message: message,
        errorCode: errorCode
    }
}

