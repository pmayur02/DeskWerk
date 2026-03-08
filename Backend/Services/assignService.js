const { userModel } = require("../DBConnection/Models/userModel");

module.exports.assignAgent = async (payload) => {
    const {orgId, deptId} = payload;
    if(!orgId || !deptId){
        return{
            message:"enter valid orgId or deptId",
            statusCode: 400,
            data:null
        }
    }
  const agent = await userModel.findOneAndUpdate(
    {
      role: "agent",
      deptId: deptId,
      orgId: orgId,
      status: "active"
    },
    {
      $inc: { pendingTicketsCount: 1 }
    },
    {
      sort: { pendingTicketsCount: 1 },
      new: true
    }
  );

      return {
        statusCode: 200,
        message: "agent assigned successfully!",
        data: agent 
    } 
};

module.exports.assignResolver = async (payload) => {
  const resolver = await userModel.findOneAndUpdate(
    {
      role: "resolver",
      deptId: payload.deptId,
      orgId: payload.orgId,
      status: "active"
    },
    {
      $inc: { pendingTicketsCount: 1 }
    },
    {
      sort: { pendingTicketsCount: 1 },
      new: true
    }
  );

        return {
        statusCode: 200,
        message: "resolver assigned successfully!",
        data: resolver // returns null if none found
    } 
};
