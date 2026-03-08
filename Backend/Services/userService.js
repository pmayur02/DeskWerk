const { userModel } = require("../DBConnection/Models/userModel");
const { inviteModel } = require("../DBConnection/Models/inviteModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { orgModel } = require("../DBConnection/Models/organisationModel");
const {transporter,generateHash} = require("../Utilities/utils")
const {generateInviteTemplate} = require("../Utilities/mailTemplates/inviteUserTemplate")
const {forgotPasswordTemplate} = require("../Utilities/mailTemplates/forgotPasswordTemplate")

module.exports.getAllUsers = async (_) => {
    try {
        const users = await userModel.find();
        if (!users || users.length === 0) {
            return null;
        }
        return {
            statusCode: 200,
            message: "Users Fetched Successfully.",
            data: users
        }
    } catch (error) {
        throw error;
    }
}

module.exports.getUser = async (userId) => {
    try {
        if (!userId) return {
            statusCode: 400,
            message: "enter valid userId",
            data: null
        }
        const user = await userModel.findById(userId);
        if (!user || user.length === 0) {
            return null;
        }
        return {
            statusCode: 200,
            message: "Users Fetched Successfully.",
            data: user
        }
    } catch (error) {
        throw error;
    }
}

module.exports.inviteUser = async (payload) => {
    try {
        if (!payload.adminEmail || !payload.adminOrgId || !payload.adminName ||!payload.name||!payload.email || !payload.role || !payload.employeeCode ) {
            return {
                statusCode: 400,
                message: "enter valid data",
                data: null
            }
        }

        const org = await orgModel.findById(payload.adminOrgId);
        if(!org){
            return {
                statusCode: 404,
                message: "Organisation not found.",
                data: null
            }
        }
        const { rawToken, hashToken, expiresAt } = generateHash();
        const insertPayload ={
            name:payload.name,
            email: payload.email,
            employeeCode:payload.employeeCode,
            role:payload.role,
            tenantId:payload.adminOrgId,
            tokenHash:hashToken,
            expiresAt:expiresAt
        }

        const inviteInstance = await inviteModel.create(insertPayload);
        if(!inviteInstance && !inviteInstance._id){
            return {
                statusCode: 500,
                message: "Failed to insert invite",
                data: null
            }
        }
        

        const inviteLink = `${process.env.LOCALHOST}/users/register-user?token=${rawToken}`;

        const html = generateInviteTemplate(org.orgName,payload.role,inviteLink,payload.adminName,expiresAt)

        const mailOptions = {
            from :payload.adminEmail,
            to:payload?.email,
            subject: `You're invited to join ${org.orgName}`,
            html
        }

        await transporter.sendMail(mailOptions)        

        return {
            statusCode: 200,
            message: "Invite send successfully.",
            data: null
        }



    } catch (error) {
        throw error;
    }
}

module.exports.registerUser = async (payload) => {
    try {
        if (!payload.name || !payload.email || !payload.employeeCode || !payload.password || !payload.role || !payload.tenantId) {
            return {
                statusCode: 400,
                message: "enter valid data",
                data: null
            }
        }

        const userExist = await userModel.findOne({email:payload.email, status:"active"});
        if (userExist) {
            return {
                statusCode: 400,
                message: "user already exists.",
                data: null
            }
        }

        const hashPassword = await bcrypt.hash(payload.password, 10);

        payload = {
            name : payload.name,
            email: payload.email,
            employeeCode: payload.employeeCode,
            password: hashPassword,
            role: payload.role,
            orgId: payload.tenantId
        }
        
        const newUser = await userModel.insertOne(payload);

        const token = jwt.sign({id: newUser._id,email:newUser.email,orgId:newUser.orgId},process.env.SECRET_KEY, { expiresIn: "4d" })

        const cookieDetails = {
            token : token,
            settings: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        }
        }       

        return {
            statusCode: 200,
            message: "You Registered successfully.",
            data: cookieDetails
        }



    } catch (error) {
        throw error;
    }
}


module.exports.login = async (payload) => {
    try {
        const { email, password } = payload;

        if (!email || !password) {
            return {
                statusCode: 400,
                message: "enter valid credentials",
                data: null
            }
        }

        const isExist = await userModel.findOne({ email: email, status: "active" });
        if (!isExist) {
            return {
                statusCode: 404,
                message: "User not found",
                data: null
            }
        }

        const validPassword = await bcrypt.compare(password, isExist.password);
        if (!validPassword) {
            return {
                statusCode: 404,
                message: "Invalid Credentials",
                data: null
            }
        }

        
        const token = jwt.sign({id: isExist._id,email:isExist.email,orgId:isExist.orgId},process.env.SECRET_KEY, { expiresIn: "4d" })

       const cookieDetails = {
            token : token,
            settings: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        }
        }       

        return {
            statusCode: 200,
            message: "LoggedIn Successful.",
            data: cookieDetails
        }


    } catch (error) {
        throw error;
    }
}


module.exports.updateUser = async (payloadData) => {
    try {
        const { userId, ...payload } = payloadData;
        if (!userId) {
            return {
                statusCode: 400,
                message: "userId is required",
                data: null
            };
        }

        const updateFields = {};
        Object.keys(payload).forEach(key => {
            if (payload[key] !== undefined) {
                updateFields[key] = payload[key];
            }
        });

        if (Object.keys(updateFields).length === 0) {
            return {
                statusCode: 400,
                message: "No fields provided to update",
                data: null
            };
        }

        const updated = await userModel.updateOne({ _id: userId, status: "active" },{ $set: updateFields });

        if (updated.matchedCount === 0) {
            return {
                statusCode: 404,
                message: "User not found",
                data: null
            };
        }

        if (updated.modifiedCount === 0) {
            return {
                statusCode: 204,
                message: "Failed to update.",
                data: null
            };
        }

        return {
            statusCode: 200,
            message: "User updated successfully",
            data: null
        };

    } catch (error) {
        throw error;
    }
}


module.exports.deleteUser = async (userId) => {
    try {

        if (!userId) {
            return {
                statusCode: 400,
                message: "enter valid user Id",
                data: null
            }
        }

        const isExist = await userModel.findOne({ _id: userId, status: "active" });
        if (!isExist) {
            return {
                statusCode: 404,
                message: "User Not Found.",
                data: null
            }
        }

        const insertComp = await userModel.updateOne({ _id: userId, status: "active" }, { $set: { "status": "inactive" } });
        if (insertComp) {
            return {
                statusCode: 200,
                message: "User deleted Successfully.",
                data: null
            }
        }

        return {
            statusCode: 400,
            message: "Failed to deleted data",
            data: null
        }

    } catch (error) {
        throw error;
    }
}


module.exports.registerDeskwerkAdmin = async (payload) => {
    try {
        if (!payload.name || !payload.email || !payload.employeeCode || !payload.password) {
            return {
                statusCode: 400,
                message: "enter valid data",
                data: null
            }
        }

        const orgExist = await orgModel.findOne({orgEmail:process.env.DESKWERK_EMAIL, status:"active"});
        if (!orgExist || Object.keys(orgExist).length ==0 ) {
            return {
                statusCode: 400,
                message: "organisation does not exists.",
                data: null
            }
        }

        const userExist = await userModel.findOne({email:payload.email, status:"active"});
        if (userExist) {
            return {
                statusCode: 400,
                message: "user already exists.",
                data: null
            }
        }

        const hashPassword = await bcrypt.hash(payload.password, 10);

        payload = {
            name : payload.name,
            email: payload.email,
            employeeCode: payload.employeeCode,
            password: hashPassword,
            role: "admin",
            orgId: orgExist._id
        }
        
        const newUser = await userModel.insertOne(payload);

        const token = jwt.sign({id: newUser._id,email:newUser.email,orgId:newUser.orgId},process.env.SECRET_KEY, { expiresIn: "4d" })

        const cookieDetails = {
            token : token,
            settings: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        }
        }       

        return {
            statusCode: 200,
            message: "You Registered successfully.",
            data: cookieDetails
        }

    } catch (error) {
        throw error;
    }
}

module.exports.sendForgotPasswordToken = async(payload)=>{
    try {
        const {email} = payload;
        const userExist = await userModel.findOne({email:email});
        if(!userExist || Object.keys(userExist).length == 0){
            return{
                statusCode:404,
                message:"No user found",
                data:null
            }
        }
        const {rawToken,hashToken,expiresAt} = generateHash();

        await userModel.updateOne({email:email},{setPasswordToken:hashToken,setPasswordTokenExpiry:expiresAt})

        const setPasswordLink = `${process.env.LOCALHOST}/users/set-password?token=${rawToken}`;
                
        const html = forgotPasswordTemplate(userExist.name,setPasswordLink,expiresAt)
                
        const mailOptions = {
                from :process.env.SMTP_USER,
                to:payload?.email,
                ...html
        }
                
        await transporter.sendMail(mailOptions)        

        return {
            statusCode: 200,
            message: "Reset Password email sent!",
            data: null
        }

    } catch (error) {
        throw error
    }
}


module.exports.resetPassword = async (payload) => {
  try {
    const { token, password } =payload;

    // Hash incoming token
    const {hashToken} = generateHash(token)

    // Find matching user
    const user = await userModel.findOne({
      setPasswordToken: hashToken,
      setPasswordTokenExpiry: { $gt: Date.now() }
    });

    if (!user) return{
        statusCode: 200,
        message: "Invalid or expired token",
        data: null
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.status = "active";

    // Clear token fields
    user.setPasswordToken = "";
    user.setPasswordTokenExpiry = "";

    await user.save();

    return {
        statusCode: 200,
        message: "Password set successfully. You can now login.",
        data: null
    }

  } catch (error) {
    throw error;
  }
};