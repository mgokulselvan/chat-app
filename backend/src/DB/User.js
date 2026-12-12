const mongoose=require('mongoose');
const Schema=mongoose.Schema;


const userSchema=new Schema({

    username:{ type:String, required:true},

    email:{ type:String, required:true, unique:true},

    password:{ type:String,
		required: function(){//no arrow function allowed
			return(!this.googleID)
		}},

    googleID:{
        type:String,
        unique: true,
        sparse: true 
    },

	contacts:{
		type:[
			{
				userID:{
					type:mongoose.Schema.Types.ObjectID,
					ref:"User",
					required:true
				},
				conversationID:{
					type:mongoose.Schema.Types.ObjectID,
					ref:"Conversation",
					required:true
				}
			}
		],
		default:[]
	}
})

//makes a collection named 'users'
const User=mongoose.model('User',userSchema);

module.exports=User;
