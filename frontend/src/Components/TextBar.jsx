import paperClip from "../assets/paperClip.svg";

export default function TextBar(){
    return(

        <div className="w-full flex flex-row p-3 gap-2 items-center ">
              <input type="text" placeholder="Type here" className=" input w-full py-5" />
              <button className="btn btn-lg btn-circle btn-primary ">-></button>
              <button className="btn btn-lg btn-circle btn-primary ">
                <img src={paperClip} ></img>
            </button>
        </div>

    )
}
