import React, { useState } from 'react'
import './Login.css'

const Login = () => {

  const [signState , setSignState] = useState('Sign In');



  return (
    <div className='login'>
        <div className='login-wrapper'>
            <h3>{signState}</h3>
            <div className='login-wrapper-inner'>
                {
                  signState=='Sign Up'? <input type="email" placeholder='Enter Email' />
                  :<></>
                }
                <input type="email" placeholder='Enter Email'  />
                <input type="password" placeholder='Enter Password' />
                <button className='btn btn-sign'>{signState}</button>
                {
                  signState == 'Sign In' ?
                  <p>Don't have account? <span style={{color:'red',cursor:'pointer'}} onClick={()=> setSignState('Sign Up')}>Sign Up</span></p>:
                  <p>Already have an account? <span style={{color:'red',cursor:'pointer'}} onClick={()=> setSignState('Sign In')}>Sign In</span></p>
                }
            </div>
        </div>
    </div>
  )
}

export default Login