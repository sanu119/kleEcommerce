const bcrypt =require('bcryptjs');
const jwt = require('jsonwebtoken');
const {User} = require('../models/User');

// register controller
const register = async(requestAnimationFrame,res)=>{
    try{
        const{name,email,pssword} = requestAnimationFrame.body;

        //validation
        if(!name || !email || !password){
            return res.status(400).json({
                message:'All fields are required'
            })
        }
//check if user already exists
const exitstingUser = await User.findOne({ email});


if (exitstingUser){
    return res.status(400).json({
        message:'User already Registered'
    })
}
// hash the pasword
const hashedPassword = bcrypt.hashSync(password, 10);


//create JWT token
const token = jwt.sign({email}, process.env.JWT_SECRET, {expiresIn:'365'});

//saveuser to database
await User.create({
    name,
    email,
    password:hashedPassword,
    token,
    role:'user'
})

return res.status(201).json({
    message:"User registered Succesfully"
})
    }catch(error){
        return res.status(500).json({
            message:'Server error' ,
            error:error.message
        })

    }
}

//login controller
const login =async(req,res)=>{
    try{
        const{email,password}=req.body;

        //findUser
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"User not found.Pleaase register first"
            })
        }

        //compare password
        const isMath =bcrypt.compareSync(password, user.password);
        if(!isMatch){
            return res.status(400).json({
                message:"Invalid password"
            })
        }
    return res.status(200).json({
        id:user._id,
        name:user.name,
        email:user.email,
        role:user.role,
        token:user.token
    })
        
    }catch(error){
        return res.status(500).json({
            message:'Server error' ,
            error:error.message
        })
    }
}

module.exports = {register,login}
