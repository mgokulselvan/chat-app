const JWT=require('jsonwebtoken');

async function sendJWT(req,res){
    const payload={
        username:req.user.username,
        email:req.user.email,
        id:req.user._id
    }

    const JWT_SECRET=process.env.JWT_SECRET;
    try{
        const token=JWT.sign(payload,JWT_SECRET,{expiresIn:"1d"});
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            maxAge:24*60*60*1000,
            sameSite:'lax'
        })

        res.status(200).json({message:"Authentication Successfull"});

    }catch(err){
        console.log(`Error while signing JWT ${err}`);
        res.status(500).json({message:"Internal Server Error"});
    }
}

module.exports=sendJWT;
