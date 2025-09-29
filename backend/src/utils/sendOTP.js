const crypto=require('crypto');
const bcrypt=require('bcrypt');
const User=require('../DB/User.js');
const Mailjet =require('node-mailjet');

async function sendOTP(req,res){

    const mailjet = Mailjet.apiConnect(
        process.env.MAILJET_API_KEY,
        process.env.MAILJET_API_SECRET
    );

    try{
    const OTP=crypto.randomInt(0,99999);
    const OTPstr=OTP.toString().padEnd(5,'0');
    const hashedOTP= await bcrypt.hash(OTPstr,10);

        const newUser=await User.findOne({_id:req.user._id});
        newUser.OTP={
                hashedOTP:hashedOTP,
                createdAt:Date.now()
            }
        const savedUser=await newUser.save();


        const request = mailjet
            .post('send', { version: 'v3.1' })
            .request({
                Messages: [
                    {
                        From: {
                            Email: 'gokulselvan121@gmail.com',
                            Name: 'Chat-App'
                        },
                        To: [
                            {
                                Email: `${savedUser.email}`,
                                Name:`${savedUser.username}`
                            }
                        ],
                        Subject: 'Your OTP',
                        TextPart: `Your OTP for the Chat app is ${OTPstr},it will be valid for 5 minutes`,
                        HTMLPart: `<h1>${OTPstr}</h1>`
                    }
                ]
            });

        const result = await request;

        if(result.body.Messages[0].Status!=="success"){
            throw new Error("Error while sending OTP")
        }

        res.status(200).json({otp:`${OTPstr}`,message:"OTP sent"});

    }catch(err){
        console.log(`Error while sending OTP ${err}`);
        res.status(500).json({message:"Internal Server Error"});
    }
}


module.exports=sendOTP;
