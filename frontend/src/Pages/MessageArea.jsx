import Texts from "../Components/Texts.jsx";
import TextBar from "../Components/TextBar.jsx";
import MessageTab from "../Components/MessageTab.jsx";

export default function MessageArea(){
    return(
        <div className="flex flex-col h-screen w-full">
        <MessageTab/>
        <Texts/>
        <TextBar/>
        </div>
    );
}
