import ChatBubble from "./ChatBubble.jsx";
import {useContext,useRef,useEffect} from "react";
import {userContext} from "../utils/ContextsProvider.jsx";

export default function Texts(){


    const {messages, socketRef, selectedContact} = useContext(userContext);

    return(
        <div className="overflow-y-auto grow">

        {
            messages.filter((message)=>{
                if(selectedContact._id.toString() !==socketRef.current.usrID.toString()){
                return ((message.sender.toString() === selectedContact._id.toString() || message.receiver.toString() === selectedContact._id.toString())&& !(message.sender.toString() === selectedContact._id .toString()&& message.receiver.toString() === selectedContact._id.toString()))//XOR
                }else{
                    return message.sender.toString() === selectedContact._id.toString() && message.receiver.toString() === selectedContact._id.toString()
                }
            }).map(
                (message)=>{
                return <ChatBubble key={ message._id } sending={message.sender===socketRef.current.usrID} content={message.content}/>
            })
        }

        </div>
    );
}
