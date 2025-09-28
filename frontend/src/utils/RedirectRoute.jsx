import {useContext} from 'react';
import {authContext} from '../App.jsx';
import {Navigate} from 'react-router-dom';

export default function RedirectRoute({children}){

    const {isAuthorised}=useContext(authContext);

    return(isAuthorised?<Navigate to="/home" replace />:children)
}
