const userModel = require('../models/user.model');
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

async function registerUser(req , res) {
    const {username ,  email , password, role= "user"} = req.body;

    const isUserAlreadyExist = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExist){
        res.status(409).json({
            message : "user is already exist"
        })
    }

    const hash = await bcrypt.hash(password , 10)

    const user  = await userModel.create({
        username, 
        email,
        password : hash ,
        role
    })

    const token = jwt.sign({
        _id : user.id,
        role : user.role,
    }, process.env.JWT_SECRET)


    res.cookie("token" , token);

    res.status(201).json({
        message : "User register Successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role
        }
    })
}

async function loginUser(req ,res){
    const { username ,  email , password} = req.body;

    const user = await userModel.findOne({
        $or: [
            {username},
            {email}
        ]
    })

    if(!user){
        return res.status(401).json({
            message : "Invaild credentials"
        })
    }


    const isPasswodVaild = await bcrypt.compare(password , user.password);

    if(!isPasswodVaild){
        return res.status(401).json({
            message : " Invaild credentials"
        })
    }

    const token = jwt.sign({
        _id : user.id,
        role : user.role,
    }, process.env.JWT_SECRET)

    res.cookie("token" , token);

    res.status(201).json({
        message : "User login  Successfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email,
            role : user.role
        }
    })
    
}

async function logOut(rq ,res){
    res.clearCookis(token)
    res.status(200).json({
        message : " User logout successfully"
    })
}

module.exports = { registerUser , loginUser ,logOut }