const User = require('../DB/User.js');

async function fetchContacts(req,res){

    try{
        //const Contacts = await Contact.findOne({userID:req.user.id},{'Contacts.contact':1})
        //fetching all the contacts and for each contact populating the user of the contact(contactID is the other user's ID)
		const user = await User.findById(req.user.id).populate('contacts.userID');//populating is required cuz frontend uses it for the initals display
		res.status(200).json(user.contacts);
    }catch(err){
        console.log(`Error while fetching contacts: ${err}`)
        res.status(500).json({message:"Interval Server Error"})
    }
}

module.exports = fetchContacts;
