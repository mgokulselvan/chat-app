import ChatBubble from "./ChatBubble.jsx";
import {useContext,useRef,useEffect} from "react";
import {userContext} from "../utils/ContextsProvider.jsx";

export default function Texts(){


    const {messages, socketRef, selectedContact} = useContext(userContext);

    return(
        <div className="overflow-y-auto grow">

        {
            messages.filter((message)=>{
                if(selectedContact !==socketRef.current.usrID){
                return ((message.sender === selectedContact || message.receiver === selectedContact)&& !(message.sender === selectedContact && message.receiver === selectedContact))//XOR
                }else{
                    return message.sender === selectedContact && message.receiver === selectedContact
                }
            }).map(
                (message)=>{
                return <ChatBubble key={ message._id } sending={message.sender===socketRef.current.usrID} content={message.content}/>
            })
        }

        </div>
    );
}
