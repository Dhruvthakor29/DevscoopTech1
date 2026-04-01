import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router'
import { NavLink } from 'react-router'




function Layout() {

  const token = localStorage.getItem('token');

  return token ? <>
    <Header />
    <Outlet />
    <Footer />
  </>
    : <NavLink to="/login" />
  
}

export default Layout