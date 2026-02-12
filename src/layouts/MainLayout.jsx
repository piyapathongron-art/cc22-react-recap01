import React from 'react'
import { Outlet } from 'react-router'
import NavBar from '../components/NavBar'

export default function MainLayout() {
    return (
        <div className='w-screen h-screen bg-gray-500'>
            <NavBar />
            <Outlet />
        </div>
    )
}
