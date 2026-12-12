const bcrypt=require('bcrypt');
const User=require('../DB/User.js');
const redis_client = require('../DB/RedisClient.js')
const JWT=require('jsonwebtoken');

async function verifyOTP(req,res,next){
    const email=req.body.email;
    const otp=req.body.otp;
    try{


        const token=req.cookies.token;
        //if token not in the cookies
        if(!token){
            res.status(400).json({message:"Token not available"});
			return;
		}

		const JWT_SECRET=process.env.JWT_SECRET;
		const payload=JWT.verify(token,JWT_SECRET);

		req.user=payload;
		if(email!=payload.email || payload.purpose!="otp-verification"){
            res.status(400).json({message:"Incorrect Token"});
			return;
		}

		const userdata = await redis_client.get(email);
		const user = JSON.parse(userdata);
		if(!user){
            res.status(400).json({message:"OTP Expired, Signup again"});
			return;
		}
		const otpRes = await bcrypt.compare(otp,user.hashedOTP)

		if(otpRes){
				await new User({
					username:user.username,
					email:user.email,
					password:user.hashedPass
				}).save();
				await redis_client.del(email);
				//set the token cookie (where our JWT token was present) to empty
				res.cookie("token","",{
					httpOnly:true,
					maxAge:0,
					sameSite:'lax',
					secure:false
				})
				res.status(200).json({message:"OTP verification successfull"});
			return;
			}else{
				res.status(400).json({message:"Incorrect OTP or email"});
				return;
			}
		}catch(err){
        console.log(`Error while verifing OTP ${err}`);
        res.status(500).json({message:"Internal server error"});
			return;
    }

}

module.exports=verifyOTP;
