const bcrypt = require('bcrypt');
const User = require('../DB/User.js');
const redis_client = require('../DB/RedisClient.js')

async function signup(req,res,next){

    try{
        //extracting data from req
        const email=req.body.email;
        const username=req.body.username;
        const password=req.body.password;

        //searching if user already exists in db
        const user=await User.findOne({email});
        if(user){
			res.status(400).json({message:"User already exists"});
        }else{
			if(await redis_client.get(email)!=null){
				res.status(400).json({message:"OTP Already sent"});
			}

            //creating new user
            //hashing the password
            const hashedPass=await bcrypt.hash(password,10);
            //creating new user
            //mounting the user to the request object

			const user={
				email:email,
				username:username,
				hashedPass:hashedPass,
			}
            req.user=user;
            next();
        }
    }catch(err){
        console.log(`Error while signing up ${err}`);
        res.status(500).json({message:"Internal Server Error"});
    }
}

module.exports=signup;
