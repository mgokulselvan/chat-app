import Texts from "../Components/Texts.jsx";
import TextBar from "../Components/TextBar.jsx";
import MessageTopBar from "../Components/MessageTopBar.jsx";

export default function MessageArea(){

    return(
        <div className="flex flex-col h-screen w-full">
        <MessageTopBar/>
        <Texts/>
        <TextBar/>
        </div>
    );
}
