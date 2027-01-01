const mongoose=require('mongoose');

async function connectMongo(){
	while(true){

		try{
			const MONGODB_URL=process.env.MONGODB_URL;
			//establishing connection with mongodb database
			await mongoose.connect(MONGODB_URL);
			console.log("Connection to Mongodb server successfull");
			break;
		}catch(err){
			console.log(`Error:\n${err}\nRetrying after 5 seconds`);
			await new Promise(

				function(resolve,reject){
					setTimeout(resolve,5*1000);
				}

			)
		}

	}
}

module.exports = connectMongo;
