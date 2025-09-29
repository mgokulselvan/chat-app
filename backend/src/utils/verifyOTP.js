const bcrypt=require('bcrypt');
const User=require('../DB/User.js');

async function verifyOTP(req,res,next){
    const email=req.body.email;
    const otp=req.body.otp;
    try{

        if(!email){
            res.status(400).json({message:"Email not present"});
        }
        const user=await User.findOne({email:email});
        if(user){
            if(user.verified){
                res.status(400).json({message:"User is already verified"});
            }else{

                const otpVresults= await bcrypt.compare(otp,user.OTP.hashedOTP);
                if(otpVresults){
                    if((Date.now()-user.OTP.createdAt)/(1000*60)>5){
                        res.status(400).json({message:"OTP is invalid,please sign in again"});
                    }else{
                        user.verified=true;
                        await user.save();
                        res.status(200).json({message:"Signup successfull,login to continue"})
                    }
                }else{
                    await User.deleteOne({email:email});
                    res.status(400).json({message:"Invalid OTP, please sign in again"});
                }
            }
        }else{
            res.status(400).json({message:"No User exists"});
        }

    }catch(err){
        console.log(`Error while verifing OTP ${err}`);
        res.status(500).json({message:"Internal server error"});
    }

}

module.exports=verifyOTP;
