import React from 'react'
import UserContext from '../context/UserContext'

const Profile = () => {
    const {user} = React.useContext(UserContext);
  
    
    if (!user) return <div>please login</div>

    return <div>Welcome {user.pass}</div>
  
}

export default Profile