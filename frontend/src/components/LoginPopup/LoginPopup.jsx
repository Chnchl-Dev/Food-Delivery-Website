import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios';

const LoginPopup = ({setShowLogin}) => {

  const {url,setToken} = useContext(StoreContext)
  const [curState,setCurState] = useState("Sign Up")
  const [data,setData] = useState({
    name:"",
    email:"",
    password:""
  })

  const onLogin = async (event) =>{
    event.preventDefault(); //prevents reloading

    let newUrl = url;
    if (curState==="Login") {
      newUrl += "/api/user/login"
    }
    else{
      newUrl += "/api/user/register"
    }
    const response = await axios.post(newUrl,data);

    if (response.data.success) {
      setToken(response.data.token);
      localStorage.setItem("token",response.data.token);
      setShowLogin(false)
      
    }
    else{
      alert(response.data.message)
    }
  }

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{curState}</h2>
          <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-items">
          {curState==="Login"?<></>: <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Your Name' required/>}
          <input name='email' onChange={onChangeHandler} value={data.email} type="email"  placeholder='Enter Your Email' required/>
          <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Enter Password' required/>
        </div>
            <button type='submit'>{curState==="Sign Up"?"Create Account":"Login"}</button>
            <div className="login-conditions">
              <input type="checkbox" required />
              <p>Please review and accept our Terms of Service and Privacy Policy to continue.</p>
            </div>
            {curState==="Sign Up"
            ? <p>Already have an account? <span onClick={()=>setCurState("Login")}>Login here</span></p>
            :<p>Create a new account? <span onClick={()=>setCurState("Sign Up")}>Click here</span></p>
            }
            
      </form>
      
    </div>
  )
}

export default LoginPopup
