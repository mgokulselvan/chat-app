const router = require('express').Router();
const verifyJWT=require('../utils/verifyJWT.js');
const User = require('../DB/User.js');
const Contact = require('../DB/Contact.js');
const Conversation = require('../DB/Conversation.js');

//api endpoint to get the details about the user
router.get('/me',
    verifyJWT,
    (req,res)=>{

        res.status(200).json(req.user);
        
    }
);

router.put('/addNewContact/:email',
    verifyJWT,
    async (req,res)=>{

        const newContactUser = await User.findOne({email:req.params.email});
        if(!newContactUser){
            return res.status(400).json({message:"User does not exist"});
        }

        //getting the current user's contacts to add the new contact
        const usrContacts= await Contact.findOne({userID:req.user.id});//getting all the contacts of that user
        const existingContact= usrContacts.Contacts.find(contactDoc=>contactDoc.contactID.toString()===newContactUser._id.toString())//normal JS function
        if(!existingContact){

            const newConvo = await new Conversation({messages:[]}).save();

            usrContacts.Contacts.push(
                {
                    contactID:newContactUser._id,
                    conversationID:newConvo._id
                }
            )
            await usrContacts.save();
            res.status(200).json({message:"Contact Added successfully"})
        }else{
            res.status(200).json({message:"Pre-existing Contact"})
        }
    }
)


router.get('/fetchContacts',
    verifyJWT,
    async (req,res)=>{
        //const Contacts = await Contact.findOne({userID:req.user.id},{'Contacts.contact':1})
        const ContactsDoc = await Contact.findOne({userID:req.user.id});
        console.log(ContactsDoc)
        res.status(200).json(ContactsDoc.Contacts);
    }
)

module.exports = router;
