const Conversation = require('../DB/Conversation.js');
const User = require('../DB/User.js');

async function fetchMessages(req,res){

    try{

        //fetching data from the url
		const contactUserID=req.params.contactUserID;

        //finding all the contacts of the user
		const user = await User.findById(req.user.id);
		const contacts = user.contacts;

        //finding the specific contact
        const requestedContact=contacts.find((contact)=>{
            return contact.userID.toString()===contactUserID
        })

        //finding the conversation document that contains all the messages
        const convo = await Conversation.findById(requestedContact.conversationID).populate({
            path:'messages',//populating all the messages in the conversation,but only a part
            options:{ 
                sort: {createdAt:-1},//will be in reverse order
                limit: 200//will limit the messages to 200
            }
        })
        res.json(convo.messages.reverse())//re reverses to make it correct
    }catch(err){
        console.log(`Error while fetching Messages ${err}`)
        res.status(500).json({message:"Internal Server Error"});
    }
}


module.exports = fetchMessages;
