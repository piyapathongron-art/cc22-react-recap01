import React from 'react'
import { NavLink } from 'react-router'

function NavBar() {
    const styles = {
        baseLink :"border p-2 rounded-md hover:bg-black hover:text-white duration-500 hover:-translate-y-1.25",
        activeLink :"border p-2 rounded-md bg-black text-white duration-1000"
    }

    const activeLink = (isActive) => isActive ? styles.activeLink : styles.baseLink

  return (
    <div className='navbar'>
        <ul className='flex gap-5 justify-center p-5 bg-gray-300 shadow'>
            <NavLink to="/" className={({isActive})=>activeLink(isActive)}>
            <li>Home</li>
            </NavLink>
            <NavLink to="post" className={({isActive})=>activeLink(isActive)}>
            <li>Post</li>
            </NavLink>
            <NavLink to="register" className={({isActive})=>activeLink(isActive)}>
            <li>Register</li>
            </NavLink>
        </ul>
    </div>
  )
}

export default NavBar