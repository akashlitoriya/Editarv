import React from 'react'
import Login from '@common/Login'
import { useNavigate } from 'react-router'

const SecuredRoute = ({children}) => {
    const navigate = useNavigate();
    // if(document.cookie.indexOf('token=') == -1){
    //     navigate('/login')
    // }
  return children;
}

export default SecuredRoute