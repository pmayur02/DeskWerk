const {inviteModel} = require("../DBConnection/Models/inviteModel");
const {userModel} = require("../DBConnection/Models/userModel");
const {generateHash} = require("../Utilities/utils")


module.exports.validateUsers= async(req,res,next)=>{
    try {
        const {token} = req.body;
        const {hashToken}= generateHash(token)
        const isTokenExist = await inviteModel.findOne({tokenHash: hashToken, isUsed: false});
        if(!isTokenExist){
            return {
                status: 400,
                message: "Invalid user creation token",
                data:[]
            }
        }
        const isExpiredToken = Date.now() > isTokenExist?.expiresAt;
        if(isExpiredToken){
            return {
                status: 400,
                message: "user creation token expired",
                data:[]
            }
        }
        
        req.user = {
            email :isTokenExist.email,
            employeeCode :isTokenExist.employeeCode,
            name :isTokenExist.name,
            role :isTokenExist.role,
            tenantId :isTokenExist.tenantId,
        };

        next()


    } catch (error) {
        throw error;
    }
}

module.exports.isDeskWerkAdmin = async(req,res,next)=>{
    try {
        const {email} = req.user;
        const isAdmin = await userModel.aggregate([
            {
                $match:{
                    email:email,
                    status:"active",
                    role:"admin"
                }
            },
            {
                $lookup:{
                    from:"organisations",
                    localField:"orgId",
                    foreignField:"_id",
                    as: "adminDetail"
                }
            },
            {
                $unwind:"$adminDetail"
            },{
                $match: {
                    "adminDetail.orgName":process.env.ORG_NAME
                }
            }
        ])

        if(!isAdmin || isAdmin.length === 0){
            return res.status(400).json({"message":"Unauthorised access."})
        }

        next()
    } catch (error) {
        throw error;
    }
}

module.exports.isAdmin = async(req,res,next)=>{
    try {
        const {email} = req.user;
        const isAdmin = await userModel.findOne({email:email, role:"admin", status:"active"})
        if(!isAdmin){
            return res.status(400).json({"message":"Unauthorised access."})
        }
        req.user.adminName = isAdmin?.name; 

        next()
    } catch (error) {
        throw error;
    }
}

module.exports.isAgent = async(req,res,next)=>{
    try {
        const {email,orgId} = req.user;
        const isAgent = await userModel.findOne({email:email, role:["agent","resolver"], status:"active", orgId:orgId})
        if(!isAgent){
            return res.status(400).json({"message":"Unauthorised access."})
        }
        req.user.agentDetail = isAgent;
        next()
    } catch (error) {
        return res.json({
            success: false,
            message: error.message,
            statusCode: 500
        });
    }
}