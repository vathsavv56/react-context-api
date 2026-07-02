import React from 'react'
import UserContext from '../context/UserContext';


const Login = () => {
    const [userName , SetUserName] = React.useState();
    const [pass , SetPass] = React.useState();

    const {SetUser} = React.useContext(UserContext);


    const handleSubmit = (e) =>{
        e.preventDefault();
        SetUser({userName , pass});
    }

  return (
    <div>

        <input type="text"  id="inp"   placeholder='enter name'
        onChange={(e)=> SetUserName(e.target.value)}
        />

        <input type="text" placeholder='enter pass'
        onChange={(e)=> SetPass(e.target.value)}
        />

        <button
        onClick={handleSubmit}
        >
            Submit
        </button>


    </div>
  )
}

export default Login