const crypto=require('crypto');
const bcrypt=require('bcrypt');
const User=require('../DB/User.js');

async function sendOTP(req,res){

    try{
    const OTP=crypto.randomInt(0,99999);
    const OTPstr=OTP.toString().padEnd(5,'0');
    const hashedOTP= await bcrypt.hash(OTPstr,10);

        const newUser=await User.findOne({_id:req.user._id});
        newUser.OTP={
                hashedOTP:hashedOTP,
                createdAt:Date.now()
            }
        await newUser.save();

        res.status(200).json({otp:`${OTPstr}`,message:"OTP sent"});

    }catch(err){
        console.log(`Error while sending OTP ${err}`);
        res.status(500).json({message:"Internal Server Error"});
    }
}


module.exports=sendOTP;
