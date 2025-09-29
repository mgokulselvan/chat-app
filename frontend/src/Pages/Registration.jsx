import GoogleButton from "../Components/GoogleButton.jsx";
import Logo from "../assets/Logo.svg";
import {useNavigate,Link} from "react-router-dom";

export default function Registration(){


const navigate=useNavigate();
function handleSubmit(e){

    const BACKEND_URL=import.meta.env.VITE_BACKEND_URL;
    e.preventDefault();
    const formData=new FormData(e.target);
    fetch(`http://localhost:3000/auth/signup`,
        {
            method:'POST',
            credentials:'include',
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({
                username:formData.get('username'),
                password:formData.get('password'),
                email:formData.get('email')
            })
        }).then(
            (res)=>{
                if(res.ok){
                    navigate('/signup/verifyotp')}
            }
        ).catch(
            (err)=>{
                console.log(err)
            }
        )
}


    return(
        <div className="flex flex-col items-center justify-center h-screen bg-[#E2EDF5]">
        {/*container containing the entire page */}

            {/*logo*/}
            <img src={Logo} className="size-[100px]"></img>

            {/*contains all the things for registration*/}
            <div className="flex flex-col items-center w-[80%] max-w-[500px] justify-center">

                {/*wraps the classic registration page containing username, email and password,along with a submit button*/}
                <form className="flex flex-col items-center justify-center gap-3 m-2 w-[80%] max-w-[500px]" onSubmit={handleSubmit} >
                    <input type="text" className="input w-full" required placeholder="Username" name="username" />
                    <input className="input validator w-full" type="email" required placeholder="mail@site.com" name="email" />
                    <input type="password" className="input w-full" required placeholder="Password" name="password" />
                    <input type="submit" value="Submit" className="btn w-full bg-blue-500" />
                </form>

                {/*//for the ----or----*/}
                <div className="divider">OR</div>
                {/*//for continuing the registration/login using google Oauth*/}
                <GoogleButton/>
                <Link to="/login" className="link link-primary">Already have an Account? Login</Link>
            </div>
        </div>

    )
}
