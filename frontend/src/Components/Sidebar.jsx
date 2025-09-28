import Avatar from "./Avatar.jsx";
import SettingsIcon from "../assets/Settings.svg";

export default function Sidebar(){


    return(
        <div className="flex flex-col justify-start items-center p-3 gap-5 bg-gray-200 rounded-md h-screen w-[60px]">

        {/*for your profile*/}
            <div className="tooltip tooltip-right" data-tip="Profile">
                <button className="cursor-pointer">
                    <Avatar/>
                </button>
            </div>


        {/* settings button*/}
            <div className="tooltip tooltip-right" data-tip="Settings">
                <button className="cursor-pointer">
                    <img src={SettingsIcon} height="40px" width="40px" className="bg-gray-300 hover:bg-gray-400 p-2 rounded-full"></img>
                </button>
            </div>
        </div>
    );
}
