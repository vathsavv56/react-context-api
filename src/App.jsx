import React from 'react'
import UserProvider from './context/UserProvider'
import Login from "../src/components/Login"
import Profile from './components/Profile'

const App = () => {
  return (
    <div>
      <UserProvider>
        <Login/>
        <Profile/>
      </UserProvider>
    </div>
  )
}

export default App