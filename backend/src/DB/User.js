const mongoose=require('mongoose');
const Schema=mongoose.Schema;


const userSchema=new Schema({
    username:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required: function(){ return(!this.googleID)}},//no arrow function allowed
    googleID:{type:String,unique:function(){return(!this.password)}}
})

//makes a collection named 'users'
const User=mongoose.model('User',userSchema);

module.exports=User;
