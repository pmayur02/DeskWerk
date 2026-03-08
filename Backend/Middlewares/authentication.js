const jwt = require("jsonwebtoken");

module.exports.userAuth = async(req, res, next)=> {
    try {
        const { token } = req.cookies;
        req.body = req.body || {}

        if (!token) return res.json({
            success: false,
            message: "No Token provided",
            statusCode: 401
        });

        const tokenData = jwt.verify(token, process.env.SECRET_KEY);

        if (tokenData.id) {
            req.user = tokenData
        } else {
            return{
                message: "Not Authorised",
                statusCode: 401}
        }

        next();

    } catch (error) {
        return res.json({
            success: false,
            message: error.message,
            statusCode: 500
        });
    }
}
