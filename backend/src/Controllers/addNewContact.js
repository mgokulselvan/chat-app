const User = require('../DB/User.js');
const Conversation = require('../DB/Conversation.js');

async function addNewContact(req,res){

    try{
        //finding if the user to be added exists in the database(has made an account)
        const newContactUser = await User.findOne({email:req.params.email});
        if(!newContactUser){
            return res.status(400).json({message:"User does not exist"});
        }
        //getting the other user's contacts to add the new contact
		const otherUserContacts = newContactUser.contacts;

		//current user
		const user = await User.findById(req.user.id);
		const userContacts = user.contacts;

        const isexistingContact= userContacts.find(contactDoc=>contactDoc.userID.toString()===newContactUser._id.toString())//normal JS function
        //if the current user doesnt have that contact,neither will the other one, as we create the contacts for both at a time
        if(!isexistingContact){

            const newConvo = await new Conversation({messages:[]}).save();

            userContacts.push(
                {
					userID:newContactUser._id,
                    conversationID:newConvo._id
                }
            )
			user.contacts = userContacts;
			await user.save();

            //proceed through this section only if the  user is not adding themselves as a contact
            if(newContactUser._id.toString()!==user._id.toString()){//have to use .toString() to compare two object ID, or else it doesnt compare properly
                otherUserContacts.push(
                    {
						userID:user._id,
                        conversationID:newConvo._id
                    }
                )
				newContactUser.contacts = otherUserContacts;
                await newContactUser.save();
            }

            res.status(200).json({message:"Contact Added successfully"})
        }else{
            res.status(200).json({message:"Pre-existing Contact"})
        }
    }catch(err){
        console.log(`Error while adding new contact: ${err}`)
        res.status(500).json({message:"Interval Server Error"})
    }
}


module.exports = addNewContact;
