const userService = require("../Services/userService");

module.exports.getAllUsers = async (req, res) => {
    try {
        let response = await userService.getAllUsers(req);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.getUser = async (req, res) => {
    try {
        const userId = req.params.userId;
        let response = await userService.getUser(userId);
        return res.status(response.statusCode).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.inviteUser = async (req, res) => {
    try {
        const payload = { adminEmail: req?.user?.email, adminOrgId: req?.user?.orgId, adminName: req?.user?.adminName, ...req?.body }
        const response = await userService.inviteUser(payload);

        return res.status(response.statusCode).json(response);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}


module.exports.registerUser = async (req, res) => {
    try {
        /**
         * req.user - name, email, employeeCode, role, tenantId
         * req.body - password
         */
        const payload = { ...req.body, ...req.user }
        const response = await userService.registerUser(payload);
        res.cookie('token', response?.data?.token, response?.data?.settings);
        return res.status(response.statusCode).json(response?.message);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}


module.exports.updateUser = async (req, res) => {
    try {
        const payload = { userId: req?.params?.userId, ...req.body };
        let response = await userService.updateUser(payload);

        return res.status(response.statusCode).json(response);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.deleteUser = async (req, res) => {
    try {

        const userId = req.params.userId;
        const response = await companyService.deleteUser(userId);

        return res.status(response.statusCode).json(response);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.login = async (req, res) => {
    try {

        const payload = req.body;
        const response = await userService.login(payload);

        res.cookie('token', response?.data?.token, response?.data?.settings);
        return res.status(response.statusCode).json(response);


    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.json({ statusCode: 200, message: "Logged Out Successful!" });
    } catch (error) {
        throw error;
    }
}


module.exports.registerDeskwerkAdmin = async (req, res) => {
    try {
        const payload = req.body;
        const response = await userService.registerDeskwerkAdmin(payload);


        res.cookie('token', response?.data?.token, response?.data?.settings);
        return res.status(response.statusCode).json(response?.message);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.resetPassword = async (req, res) => {
    try {
        const payload = req.body;
        const response = await userService.resetPassword(payload);


        res.cookie('token', response?.data?.token, response?.data?.settings);
        return res.status(response.statusCode).json(response?.message);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}

module.exports.sendForgotPasswordToken = async (req, res) => {
    try {
        const payload = req.body;
        const response = await userService.sendForgotPasswordToken(payload);

        res.cookie('token', response?.data?.token, response?.data?.settings);
        res.status(response.statusCode).json(response?.message);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
            error: error.message
        });
    }
}