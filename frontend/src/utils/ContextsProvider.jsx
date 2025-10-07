import { createContext, useRef, useState } from "react";

export const userContext= createContext();

export default function ContextsProvider({children}){

    const myInfoRef = useRef(null);
    const socketRef = useRef(null);
    const [messages, setMessages] = useState([]);
    const [selectedContact, setSelectedContact] = useState();
    const [myContacts,setMyContacts] = useState([]);

    return(
        <>

        <userContext.Provider value={{ myInfoRef, socketRef, messages, setMessages, selectedContact, setSelectedContact, myContacts, setMyContacts}} >
            {children}
        </userContext.Provider >

        </>
    )

}
