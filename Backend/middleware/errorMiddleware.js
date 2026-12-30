
const errorMiddleware = (err, req, res, next) => {
    console.error(err);

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed.",
            errors: Object.values(err.errors).map(
                error => error.message
            )
        });
    }
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid data format."
        });
    }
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

    res.status(500).json({
        success: false,
        message: "Internal server error."
    });
};

module.exports = errorMiddleware;
