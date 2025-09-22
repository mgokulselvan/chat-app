import Sidebar from "../Components/Sidebar.jsx";
import MessageList from "../Components/MessageList.jsx";

export default function Home(){

    return(
        <>
        <div className="grid ">{/*Covers the entire Home*/}
        <Sidebar/>
        <MessageList/>
        </div>
        </>
    );
}
