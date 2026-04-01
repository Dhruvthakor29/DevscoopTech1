import axios from 'axios';
import React from 'react'
import { useState , useEffect } from 'react';
import { NavLink } from 'react-router';
import { useNavigate } from 'react-router';

const Profile = () => {

    const [userData, setUserData] = useState()
    const nav = useNavigate();
    useEffect(() => {
        profiledata()
    }, [])
    

    const profiledata = () => {
        const token = JSON.parse(localStorage.getItem('token'));
        // const reftoken = JSON.parse(localStorage.getItem('reftoken'));

        const header = {
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }


        axios.get('https://api.escuelajs.co/api/v1/auth/profile', header)
            .then((res) => {
                setUserData(res.data);
                console.log("user data", res);
            }).catch((err) => {
                console.log(err);
                console.log("UnAuthorized");
                alert("data fetching error");
            })
    }

    const handelLogout = () => {

        setUserData()
        localStorage.removeItem('token');
        localStorage.removeItem('reftoken');
        alert("LogOut Successfuly");
        nav("/login");
    }


    return (
        <>
            <div className='h-screen bg-gray-300  d-flex justify-items-center content-center'>
                <div className='w-2xl h-100 bg-white rounded-lg '>
                    <div className='d-flex w-2xl h-100 content-center justify-center'>
                        <div>
                            <div className='d-flex content-center justify-self-center'><img src={userData?.avatar} className="size-8 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10" alt="Avatar" /></div>

                            <p>Name :{userData?.name} </p>
                            <p>email :{userData?.email} </p>
                            <p>password :{userData?.password}  </p>
                            <p>role : {userData?.role} </p>
                        </div>
                        <div>


                            <button className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800' onClick={handelLogout}>LogOut</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Profile