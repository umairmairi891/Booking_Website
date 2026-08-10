import React from 'react'
import {NavLink, Link } from 'react-router-dom'
function Footer() {
    return (
        <div className='bg-blue-950 w-full  h-auto  mb-10 py-5'>
            <footer className='flex flex-col md:flex-row text-white p-10 md:p-5  justify-around'>
                <div className="text-white flex flex-col">
                    <h2 className='text-3xl font-[Roboto]'>About</h2>
                    <div className="">
                        <ul className='space-y-3 font-[Itel] text-xl mt-4'>
                            <NavLink to='/about' className={({isActive})=>
                                isActive ? 'text-orange-500 text-2xl ' : 'text-white mt-5'
                            }>
                                <li className='text-xl'>About</li>
                            </NavLink>
                            <NavLink to='/contact' className={({isActive})=>isActive? 'text-orange-500 text-2xl font-semibold':'text-white'}>
                                <li className='text-xl mt-3'>Contact</li>
                            </NavLink>
                            <NavLink to='/list' className={({isActive})=>isActive? 'text-orange-500 text-2xl font-semibold':'text-white'}>
                                <li className='text-xl mt-3'>List</li>
                            </NavLink>
                            <NavLink to='/rating' className={({isActive})=>isActive?'text-orange-500 text-2xl font-semibold':'text-white'}>
                                <li className='text-xl mt-3'>Rating</li>
                            </NavLink>
                        </ul>
                    </div>
                </div>
                <div className="mt-6 md:mt-0">
                    <div className="">
                        <h2 className='text-3xl font-[Roboto]' >Links</h2>
                    </div>
                    <ul className='space-y-2 font-[Itel] text-xl mt-4'>
                        <NavLink to='/flights' className={({isActive})=>isActive? 'text-orange-500 text-2xl font-semibold': 'text-white'}>
                            <li className='text-xl mt-3'>Booking</li>
                        </NavLink>
                        <NavLink to='/packages' className={({isActive})=> isActive ? 'text-orange-500 text-2xl font-semibold':'text-white'}>
                            <li className='text-xl mt-3'>Packages</li>
                        </NavLink>
                        <NavLink to='/destination' className={({isActive})=>isActive? 'text-orange-500 text-2xl font-semibold':'text-white'}>
                            <li className='text-xl mt-3'>Destinations</li>
                        </NavLink>
                    </ul>
                </div>
                <div className="mt-6 md:mt-0">
                    <div className="">
                        <h2 className='text-3xl font-[Roboto]'>Blogs</h2>
                    </div>
                    <ul className='space-y-2 font-[Itel] text-xl mt-4'>
                        <NavLink to='/blog' className={({isActive})=>isActive ? 'text-orange-500 text-2xl font-semibold':'text-white'}>
                            <li className='text-xl mt-3'>Blog</li>
                        </NavLink>
                        <NavLink to='/team' className={({isActive})=>isActive? 'text-orange-500 text-2xl font-semibold':'text-white' }>
                            <li className='text-xl mt-3'>Our Team</li>
                        </NavLink>
                        <NavLink to='/passion' className={({isActive})=>isActive?'text-orange-500 text-2xl font-semibold':'text-white'}>
                            <li className='text-xl mt-3'>Our Passion</li>
                        </NavLink>
                    </ul>
                </div>
                <div className="mt-6 md:mt-0">
                    <h2 className='font-bold font-[Roboto] text-2xl'>Connect with Us</h2>
                    <div className="mt-5 bg-white text-black px-2 py-2 rounded-xl shadow-2xl">
                        <input className='text-black px-5 py-2 outline-none ' type="email" placeholder='Email@gmail.com' />
                        <button className='cursor-pointer bg-yellow-400 hover:bg-blue-800 hover:text-white transition hover:rounded px-2 py-2 rounded-xl'>Submit</button>
                    </div>
                </div>
            </footer>
            <div className="text-white text-center text-xl md:text-2xl font-bold font-[Itel]">
                <p><span>Smart Travel @2026 </span>All Rights Resrved</p>

            </div>
        </div>
    )
}

export default Footer