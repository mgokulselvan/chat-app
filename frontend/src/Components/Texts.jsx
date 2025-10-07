import ChatBubble from "./ChatBubble.jsx";
import {useContext,useRef,useEffect} from "react";
import {userContext} from "../utils/ContextsProvider.jsx";

export default function Texts(){


    const {messages, socketRef} = useContext(userContext);
/*    useEffect(
        ()=>{
            if(!socketRef.current) return;//In case socketRef is not initialised(During the first render)

        },[socketRef]
    )
*/   

    return(
        <div className="overflow-y-auto grow">

        {
             messages.map((message)=>{
                return <ChatBubble sending={message.sender===socketRef.current.usrID} content={message.content}/>
            })
        }

        </div>
    );
}
