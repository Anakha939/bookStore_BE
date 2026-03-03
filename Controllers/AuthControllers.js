const userModel = require("../Models/UserModel");
const jwt = require('jsonwebtoken')
// in backend we only way can communicacate through response
exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let email = req.body.email;
    let password = req.body.password;
    

    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      res.status(409).json({ message: "this email id is already registered" });
    } else {
      let newUser = new userModel({ userName, password, email });
      await newUser.save();
      res.status(201).json({ message: "Successfully registered", newUser });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
        if(existingUser.password == password){

            let payload = {
                email : existingUser.email,
                userType : existingUser.userType
            }
// this token stored in FE then become login logic return this token for verify if it is 
// User sends email & password → backend checks user → verifies password → generates JWT → sends token → frontend stores token → token is used to access protected routes.
            let token = jwt.sign(payload,process.env.jwtSecret)
            if(existingUser.userType =="Admin"){
              res.status(200).json({message:"Successfully logged",token,isAdmin:true})
            }else{
              res.status(200).json({message:"Successfully logged",token,isAdmin:false})
            }
                res.status(200).json({message:'successfully logined',token})
            console.log(token)
        }else{
            res.status(401).json({message:'Invalid Password'})
        }
    } else {
      res
        .status(404)
        .json({
          message: "user with this email id is not registered, please register",
        });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.googleLogin = async(req,res)=>{
  try {
    let {userName,email,proPic} = req.body
    let existingUser = await userModel.findOne({email : email})
    if(existingUser){
        let payload = {
                email : existingUser.email,
                userType : existingUser.userType
            }
            let token = jwt.sign(payload,process.env.jwtSecret)
                res.status(200).json({message:'successfully logined',token})
    }else{
      let newUser = new userModel({
        userName,email,proPic,password :'asdfghj'

      })
      await newUser.save()
       let payload = {
                email : newUser.email,
                userType : newUser.userType
            }
            let token = jwt.sign(payload,process.env.jwtSecret)
                res.status(200).json({message:'successfully logined',token})
    }
  } catch (error) {
   console.log(error)
   res.status(500).json({ message: "Something went wrong in the server" });
  }
}

exports.getUserDetails=async(req,res)=>{
  try {
    let email = req.userMail

    let userDetails = await userModel.findOne({email:email})
    res.status(200).json(userDetails)
  } catch (error) {
    console.log(error)
   res.status(500).json({ message: "Something went wrong in the server" });
  }
} 

exports.updateProfile = async(req,res)=>{
  try {
    let{id} = req.params
    let {userName,password,bio}=req.body

    let proPic = req.file.filename
    // last {} option is used for update data pass to FE 
    let updatedUser = await userModel.findByIdAndUpdate({_id:id},{userName,password,bio,proPic},{new:true})
    res.status(200).json(updatedUser)
  } catch (error) {
    console.log(error)
   res.status(500).json({ message: "Something went wrong in the server" });
  }
}

exports.getAllUsers = async(req,res)=>{
  try {
    let allUsers = await userModel.find({userType: "User"}).select('-password')
    res.status(200).json(allUsers)
  } catch (error) {
     console.log(error)
   res.status(500).json({ message: "Something went wrong in the server" });
  }
}