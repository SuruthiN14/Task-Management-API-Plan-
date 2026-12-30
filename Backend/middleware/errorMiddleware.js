
const errorMiddleware = (err, req, res, next) => {
    console.error("Error:", err.message);

    // Mongoose validation errors
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed.",
            errors: Object.values(err.errors).map(
                error => error.message
            )
        });
    }

    // Invalid MongoDB ID
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid data format."
        });
    }

    // Duplicate database value
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Duplicate value already exists."
        });
    }

    // Invalid JSON request
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body."
        });
    }

    // General server error
    return res.status(500).json({
        success: false,
        message: "Internal server error."
    });
};

module.exports = errorMiddleware;
