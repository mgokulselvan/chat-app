import Avatar from "./Avatar.jsx";
import hamburger from "../assets/hamburger.svg";

export default function MessageTopBar(){
    return(
        <div className="navbar flex bg-base-100 shadow-sm justify-between px-3 items-center ">

        {/*the other user's profile*/}
            <Avatar/>

        {/*settings for that chat*/}
            <button className="btn btn-square btn-ghost">
                <img src={hamburger} height="30px" width="30px" ></img>
            </button>

        </div>
    );
}
