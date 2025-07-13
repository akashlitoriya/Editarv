import React from 'react'
import Login from '@common/Login'

const SecuredRoute = ({children}) => {
    if(!document.cookie.indexOf('token=')){
        return (
            <Login />
        )
    }
  return children;
}

export default SecuredRoute