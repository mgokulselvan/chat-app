const crypto=require('crypto');
const bcrypt=require('bcrypt');
const User=require('../DB/User.js');
const nodemailer =require('nodemailer');

async function sendOTP(req,res){

	const transporter = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user:process.env.GOOGLE_GMAIL_ADDRESS,
			pass: process.env.GOOGLE_APP_PASSWORD, // The 16-character App Password
		},
	});

	try{
		//generating OTP
		const OTP=crypto.randomInt(0,99999);

		//making so that the OTP always has 5 digits
		const OTPstr=OTP.toString().padEnd(5,'0');

		//hashing the OTP before saving it in DB
		const hashedOTP= await bcrypt.hash(OTPstr,10);

		//searching for the user to save the OTP in 
		const newUser=await User.findOne({_id:req.user._id});
		newUser.OTP={
			hashedOTP:hashedOTP,
			createdAt:Date.now()
		}
		const savedUser=await newUser.save();

		//sending Mail(For OTP)

		const message = {
			from:process.env.GOOGLE_GMAIL_ADDRESS,
			to:`${savedUser.email}`,
			subject: "Your One Time Password(OTP)",
			text: `Hello ${savedUser.username},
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
		if(info.accepted.length==0){
			throw new Error("Error while sending OTP")
		}

		res.status(200).json({message:"OTP sent"});

	}catch(err){
		console.log(`Error while sending OTP ${err}`);
		res.status(500).json({message:"Internal Server Error"});
	}
}

module.exports=sendOTP;
