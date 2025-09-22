import GoogleButton from "../Components/GoogleButton.jsx";
import Logo from "../assets/Logo.svg";

export default function Login(){
    return(
        <div className="flex flex-col items-center justify-center h-screen bg-[#E2EDF5]">
        {/*container containing the entire page */}

            {/*logo*/}
            <img src={Logo} className="size-[100px]"></img>

            {/*contains all the things for registration*/}
            <div className="flex flex-col items-center w-[80%] max-w-[500px] justify-center">

                {/*wraps the classic registration page containing username, email and password,along with a submit button*/}
                <form className="flex flex-col items-center justify-center gap-3 m-2 w-[80%] max-w-[500px]">
                    <input type="text" className="input w-full" required placeholder="Username" />
                    <input className="input validator w-full" type="email" required placeholder="mail@site.com" />
                    <input type="password" className="input w-full" required placeholder="Password" />
                    <input type="submit" value="Submit" className="btn w-full bg-blue-500" />
                </form>

                {/*//for the ----or----*/}
                <div className="divider">OR</div>
                {/*//for continuing the registration/login using google Oauth*/}
                <GoogleButton/>

            </div>
        </div>

    )
}
