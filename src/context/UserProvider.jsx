import React, { useState } from 'react'
import UserContext from "../context/UserContext"


const UserProvider = ({children}) => {
    const [user , SetUser] = useState();

  return (
    <UserContext.Provider value={{user , SetUser}}>
        {children}
    </UserContext.Provider>
  )
}

export default UserProvider