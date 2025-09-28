import Avatar from "./Avatar.jsx";
import SettingsIcon from "../assets/Settings.svg";

export default function Navbar(){
    return(
        <div className="navbar bg-base-100 shadow-sm gap-2 sticky top-0 z-1">
            
        {/*app logo*/}
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>

        {/*settings button*/}
            <button className=" flex-none cursor-pointer">
                <img src={SettingsIcon} height="44px" width="44px" className=" hover:bg-gray-300 p-2 rounded-full"></img>
            </button>

        {/*profile button*/}
            <div className="flex-none">
                <button className="btn btn-square btn-ghost mr-3">
                    <Avatar/>
                </button>
            </div>
        </div>
    );
}
