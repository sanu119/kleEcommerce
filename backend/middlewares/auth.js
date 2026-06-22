const jwt = require('jsonwebtoken');

const protect = (req,res, next)=>{
    try{
        const token = req.headres.token;
        if(!token){
            return res.status(401).json({
                message: 'No token. Please login first'
            })
        }
//verify my token
const decoded =jwt.verify(token,process.env.JWT_SECRETE);

//send this with user
req.user = decoded;
next();



    }catch(error){
        return res.status(401).json({
            message:"Invalid or expired token"
        })

    }
    }
    module.exports = {protect};
