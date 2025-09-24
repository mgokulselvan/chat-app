import Avatar from "./Avatar.jsx";
import hamburger from "../assets/hamburger.svg";

export default function MessageTab(){
    return(
<div className="navbar flex bg-base-100 shadow-sm justify-between px-3 items-center ">
        <Avatar/>
    <button className="btn btn-square btn-ghost">
        <img src={hamburger} height="30px" width="30px" ></img>
    </button>
  </div>
    );
}
