import React from 'react'
import { RouterProvider } from 'react-router'
import router from './router/router'
import { ToastContainer } from 'react-toastify'

export default function App() {
  return (
  <>
    <ToastContainer position='top-center'/>
    <RouterProvider router={router}/>
  </>
  )
}
