import Navbar from "./Navbar.jsx";
import ListItem from "./ListItem";

export default function ContactList({setContactWinOpen}){

    return(
        <div className="bg-gray-500 flex flex-col w-full overflow-y-auto w-full h-screen relative">

            <Navbar/>

            <div className="tooltip tooltip-left absolute bottom-3 right-3" data-tip="New Contact">
                <button className="btn btn-lg btn-circle btn-primary text-3xl  "  onClick={()=>setContactWinOpen(true)}> + </button>
            </div>

        </div>
    );
}
