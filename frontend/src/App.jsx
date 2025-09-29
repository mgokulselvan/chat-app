import Registration from "./Pages/Registration.jsx";
import Login from "./Pages/Login.jsx";
import Home from "./Pages/Home.jsx";
import {BrowserRouter,Route,Routes} from 'react-router-dom';
import ProtectedRoute from "./utils/ProtectedRoute.jsx";
import RedirectRoute from "./utils/RedirectRoute.jsx";
import verifyOTP from "./Components/verifyOTP.jsx";

import {createContext,useState} from 'react';


export const authContext=createContext();

export function App(){

    const [isAuthorised,setIsAuthorised]=useState(false);

    return(
        <div className="relative">
            <authContext.Provider value={{isAuthorised,setIsAuthorised}}>
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" index element=<RedirectRoute><Login/></RedirectRoute>/>
                        <Route path="/signup" element=<RedirectRoute><Registration/></RedirectRoute>>
                            <Route path="verifyotp" element=<verifyOTP/>/>
                        </Route>
                        <Route path="/home" element=<ProtectedRoute><Home/></ProtectedRoute>/>
                    </Routes>
                </BrowserRouter>
            </authContext.Provider>
        </div>
    );
}
