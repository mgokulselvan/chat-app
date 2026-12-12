const crypto=require('crypto');
const bcrypt=require('bcrypt');
const User=require('../DB/User.js');
const nodemailer =require('nodemailer');
const redis_client = require('../DB/RedisClient.js');
const JWT=require('jsonwebtoken');

async function sendOTP(req,res){

	const transporter = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user:process.env.GOOGLE_GMAIL_ADDRESS,
			pass: process.env.GOOGLE_APP_PASSWORD, // The 16-character App Password
		},
	});

	let user=req.user;

	try{
		//generating OTP
		const OTP=crypto.randomInt(0,99999);

		//making so that the OTP always has 5 digits
		const OTPstr=OTP.toString().padEnd(5,'0');

		//hashing the OTP before saving it in DB
		const hashedOTP= await bcrypt.hash(OTPstr,10);

		user.hashedOTP = hashedOTP;
		//sending Mail(For OTP)
		await redis_client.set(user.email, JSON.stringify(user),{EX: 300});

		const message = {
			from:process.env.GOOGLE_GMAIL_ADDRESS,
			to:`${user.email}`,
			subject: "Your One Time Password(OTP)",
			text: `Hello ${user.username},
Your One Time Password for signing up is: ${OTPstr}
Do not share this code with anyone.

If you did not request this OTP, please ignore this message.`,
			headers: {
				"X-Email-Type": "OTP",
				"X-Auto-Response-Suppress": "All",
			},
			//date: new Date("2000-01-01 00:00:00"),
		};

		const info = await transporter.sendMail(message);

		//it can send lot of messages, so this is one way to check if it was success, also we are only sending one message instead of many

		if (!info.accepted.includes(user.email)) {
			await redis_client.del(user.email);
			throw new Error("Error while sending OTP");
		}
		let payload={
			email:user.email,
			purpose:"otp-verification"
		};

		const JWT_SECRET=process.env.JWT_SECRET;
        const token=JWT.sign(payload,JWT_SECRET,{expiresIn:"5m"});
        //storing the JWT token in the token cookie 
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            maxAge:5*60*1000,
            sameSite:'lax'
        })

		res.status(200).json({message:"OTP sent"});
		return;

	}catch(err){
		console.log(`Error while sending OTP ${err}`);
		await redis_client.del(user.email);
		res.status(500).json({message:"Internal Server Error"});
	}
}

module.exports=sendOTP;
