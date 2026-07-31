import React, { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
function Login() {
    const { hanldeLogin, error } = useOutletContext()
    const [isempty, setIsEmpty] = useState(false)
    const [form, setForm] = useState({
        email: '',
        password: ''
    })

    const navigate = useNavigate();
    const hanldesubmit = (e) => {
        e.preventDefault()

        if (form.email.length > 0 && form.password.length > 0) {
            hanldeLogin(form)
            setIsEmpty(false)
        } else {
            setIsEmpty(!isempty)
        }
        setForm({ email: '', password: '' })
    }
    return (
        <div className='w-full h-auto mb-10 flex justify-center items-start mt-10'>
            <section className='w-85 md:w-3xl shadow-2xl rounded bg-white p-2 md:p-5 flex flex-col justify-start'>
                <div className="flex flex-col ">
                    <h2 className='text-2xl md:text-4xl font-bold font-[Roboto] text-center'>Login</h2>
                    <form action="" onSubmit={hanldesubmit} className='w-80 md:w-2xl mt-5  px-2 md:px-10'>
                        <label className='block text-xl md:text-2xl font-[Itel]' htmlFor="">Email</label>
                        <input className='bg-white w-full shadow-2xl px-4 py-2 rounded-xl mt-2 border-2 border-gray-500' type="text" placeholder='Enter your Email' value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                        <label className='block mt-5 text-xl md:text-2xl font-[Itel] ' htmlFor="">Password</label>
                        <input type="text" className='bg-white w-full shadow-2xl px-4 py-2 rounded-xl mt-2 border-2 border-gray-500' placeholder='Enter your password' value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                        <input type="submit" value='Login' className='bg-blue-900 w-full mt-10 py-2 text-white rounded cursor-pointer hover:bg-indigo-800' />
                    </form>
                </div>
                <div className="mt-5 text-center text-lg md:text-xl font-[Roboto]">
                    <p>Create an Account :<Link to='/register' className='text-blue-900'>Register Now</Link></p>
                </div>
                {error && (
                    <div className="text-center mt-2">
                        <span className='text-red-600 font-bold'>Invalid Credentials</span>
                    </div>
                )}
                {isempty && (
                    <div className="text-center mt-2">
                        <span className='text-red-600 font-bold'>Please Enter Email and Password</span>
                    </div>
                )}
            </section>
        </div>
    )
}

export default Login