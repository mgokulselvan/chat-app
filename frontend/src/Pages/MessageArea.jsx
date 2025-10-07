import Texts from "../Components/Texts.jsx";
import TextBar from "../Components/TextBar.jsx";
import MessageTopBar from "../Components/MessageTopBar.jsx";
import {useContext, useEffect } from "react";
import {userContext} from "../utils/ContextsProvider.jsx";

export default function MessageArea(){
    const {messages,setMessages, selectedContact} = useContext(userContext);

    useEffect(()=>{

        if(selectedContact){
            fetch(`http://localhost:3000/api/fetchMessages/${selectedContact}`,
                {
                    method:"GET",
                    credentials:"include"
                })
                .then((data)=>{
                    data.json()
                        .then((messages)=>{
                            console.log(messages)
                            setMessages(messages);
                        })
                })
        }

    },[selectedContact])

    return(
        <div className="flex flex-col h-screen w-full">
        <MessageTopBar/>
        <Texts/>
        <TextBar/>
        </div>
    );
}
