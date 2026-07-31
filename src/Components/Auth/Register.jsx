import React, { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { useAuth } from '../../Context/AuthContext'
function Register() {
    const { handleSignUp } = useOutletContext()
    const [register, setRegister] = useState([])
    const [form, setForm] = useState({
        name: '',
        Email: '',
        Password: ''
    })
    const registerUser = (e) => {
        e.preventDefault();

        const newUser = {
            id: Date.now(),
            name: form.name,
            email: form.Email,
            password: form.Password
        };

        handleSignUp(newUser)
        setForm({ name: '', Email: '', Password: '' });

    };
    return (
        <div className='w-full h-auto mb-10 flex justify-center items-start mt-10'>
            <section className='w-85 md:w-3xl shadow-2xl rounded bg-white p-2 md:p-5 flex justify-start flex-col'>
                <div className="flex flex-col ">
                    <h2 className='text-2xl md:text-4xl font-bold font-[Roboto] text-center'>Register Now</h2>
                    <form action="" onSubmit={registerUser} className='w-80 md:w-2xl mt-5 px-2  md:px-10'>
                        <label className='block text-xl md:text-2xl font-[Itel]' htmlFor="">Enter Name</label>
                        <input className='bg-white w-full shadow-2xl px-4 py-2 rounded-xl mt-2 border-2 border-gray-500 ' type="text" placeholder='Enter your name' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                        <label className='block text-xl md:text-2xl font-[Itel] mt-5' htmlFor="">Email</label>
                        <input className='bg-white w-full shadow-2xl px-4 py-2 rounded-xl mt-2 border-2 border-gray-500' type="text" placeholder='Enter your email' value={form.Email} onChange={(e) => setForm({ ...form, Email: e.target.value })} />
                        <label className='block mt-5 text-xl md:text-2xl font-[Itel] ' htmlFor="">Password</label>
                        <input type="text" className='bg-white w-full shadow-2xl px-4 py-2 rounded-xl mt-2 border-2 border-gray-500' placeholder='Enter your password' value={form.Password} onChange={(e) => setForm({ ...form, Password: e.target.value })} />
                        <input type="submit" value='Register' className='bg-blue-900 w-full mt-10 py-2 text-white rounded cursor-pointer hover:bg-indigo-800' />
                    </form>
                </div>
                <div className="mt-5 text-center text-xl font-[Roboto]">
                    <p>Already an Account ? :<Link to='/login' className='text-blue-900'>Login</Link></p>
                </div>
            </section>
        </div>

    )
}

export default Register