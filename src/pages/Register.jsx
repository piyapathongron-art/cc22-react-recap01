import axios from 'axios'
import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { toast } from 'react-toastify'

function Register() {
    const [formData, setFormData] = useState({
        username : '',
        password : '',
        email : '',
        phone : ''
    })

    const [error, setError] = useState({})

    const Styles = {
        inputStyles:'border block px-3 bg-gray-200 rounded-md',
        errorStyles:'text-red-500'
    }
    const navigate = useNavigate()

    const hdlChange = (e) => {
        const {name,value} = e.target
        setFormData((prev)=>({...prev, [name]:value}))
    }

    const hdlSubmit = async (e) => {
        e.preventDefault()
        const {username,password,email,phone} = formData

        // if(!username.trim() || !password.trim() || !email.trim() || !phone.trim()){
        //    return alert('check your inforamtion')

        const fieldError ={}

        if(!username.trim()){
            fieldError.username = 'check ur username'
        }
        if(!password.trim()){
            fieldError.password = 'check ur password'
        }
        if(!email.trim()){
            fieldError.email = 'check ur email'
        }
        if(!phone.trim()){
            fieldError.phone = 'check ur phone'
        }
        if(Object.keys(fieldError).length > 0){
            return setError(fieldError)
        } else {

        try {
            const res = await axios.post("https://jsonplaceholder.typicode.com/posts",formData)
            toast.success('registation success')
            console.log("regis success", res.data)
            navigate('/post')
        } catch (error) {
            toast.error('nononnono')
            
        }
        }
    }

  return (
    <>
    <div className='flex justify-center flex-col  items-center h-[80%]'>
        <form className='flex flex-col border-2 p-10 bg-gray-400 shadow-2xl rounded-2xl gap-3 h-100 m-5
        '>
            <label>Username :
                <input name="username" value={formData.username} onChange={hdlChange} className={Styles.inputStyles}/>
                {error.username && <p className={Styles.errorStyles}>{error.username}</p>}
            </label>
            <label>Password :
                <input name="password" value={formData.password} onChange={hdlChange} className={Styles.inputStyles}/>
                {error.password && <p className={Styles.errorStyles}>{error.password}</p>}
            </label>
            <label>Email :
                <input name="email" value={formData.email} onChange={hdlChange} className={Styles.inputStyles}/>
                {error.email && <p className={Styles.errorStyles}>{error.email}</p>}
            </label>
            <label>Phone :
                <input name="phone" value={formData.phone} onChange={hdlChange} className={Styles.inputStyles}/>
                {error.phone && <p className={Styles.errorStyles}>{error.phone}</p>}
            </label>

            <button className='rounded-md border mt-10 bg-gray-200 cursor-pointer :gover' onClick={hdlSubmit}>Submit</button>
        </form>
    </div>
        <pre>{JSON.stringify(formData)}</pre>
    </>
  )
}

export default Register