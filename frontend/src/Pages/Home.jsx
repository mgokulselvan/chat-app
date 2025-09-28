import Sidebar from "../Components/Sidebar.jsx";
import ContactList from "../Components/ContactList.jsx";
import MessageArea from "./MessageArea.jsx";

export default function Home(){

    return(
        <div className="flex flex-row max-w-screen overflow-x-clip ">{/*Covers the entire Home*/}
            <Sidebar/>
            <ContactList/>
            <MessageArea/>
        </div>
    );
}
