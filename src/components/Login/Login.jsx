import axios from 'axios';
import React, { useState } from 'react'
import Profile from '../UserProfile/Profile';

import { Navigate } from 'react-router';
import { useNavigate } from 'react-router';

const Login = () => {

    const [email, setemail] = useState('');

  
    const [password, setpassword] = useState('')
    const nav = useNavigate();

    const handleSubmit = () => {
        const data = {
            email: email,
            password: password,
        }
        console.log("output", data);

        axios.post('https://api.escuelajs.co/api/v1/auth/login', data)
            .then((res) => {
                localStorage.setItem("token", JSON.stringify(res.data.access_token));
                // localStorage.setItem("reftoken", JSON.stringify(res.data.refresh_token));
                console.log("Login Success Fully");
                console.log(res);
                console.log(res.data.refresh_token)
                nav("/")

            }).catch((err) => {
                console.log(err)
            })
    }

    



    return (
        <>
            <div className='h-screen bg-gray-300  d-flex justify-items-center content-center'>

                <div className='w-2xl h-100 bg-white rounded-lg '>
                    <div className='d-flex w-2xl h-100 content-center '>
                        <div className='m-2'>
                            <input className='w-50 bg-blue-300 px-4 py-3 rounded-lg'
                                onChange={(e) => setemail(e.target.value)} type="email" name="" id="" placeholder='Enter Valid Email' />
                        </div>
                        <div>
                            <input className='w-50 bg-blue-300 px-4 py-3 rounded-lg' onChange={(e) => setpassword(e.target.value)} type="password" name="" id=" " placeholder='Enter Password' />
                        </div>
                        
                        <div className='mt-3'>
                            <button className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800' onClick={handleSubmit}
                             
                            >Login</button>
                           
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login