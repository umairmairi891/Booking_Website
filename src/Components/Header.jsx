import {X, MenuIcon } from 'lucide-react'
import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
const Header = ({ user, onlogout }) => {
  const [mobileOpen, setIsMobileOpen] = useState(false)
  const [open, setOpen]=useState(false)
  const navigate = useNavigate()

  const navLinks = [
    { Lable: 'Home', link: '/home' },
    { Lable: 'About', link: '/about' },
    { Lable: 'Packages', link: '/packages' },
    { Lable: 'Flights', link: '/flights' },
  ]

  return (
    <div>
      <section className='w-full relative'>
        <nav className=' flex justify-around w-full py-1 md:py-3 items-center mt-1 bg-mist-100' >
          <div className=""><img className='w-10 md:w-20 h-10 md:h-20 rounded-[50%] object-cover' src="/Images/Gemini_Generated_Image_lrhatxlrhatxlrha (1).png" alt="" /></div>
          <div className="hidden md:flex ">
            <ul className='flex gap-5 bg-white shadow-2xl rounded-2xl w-[110%] px-5 py-2'>
              {navLinks.map((link) => (
                <div className="" key={link.Lable}>
                  <NavLink to={link.link} className={({ isActive }) =>
                    isActive ? 'text-orange-600' : 'text-black'
                  } >
                    <li className=' mx-4 font-bold font-[Roboto] text-xl px-4 py-2 rounded  cursor-pointer'>{link.Lable}</li>
                  </NavLink>
                </div>
              ))}
            </ul>
            </div>
          <div className="bg-white hidden md:block px-4 py-2 font-[Roboto] hover:bg-blue-700 hover:text-white cursor-pointer font-bold text-xl text-black rounded-2xl ">
            {
              user && user.id ? (
                <button className='cursor-pointer' onClick={() => navigate('/profile')}>Profile</button>
              ) : (
                <NavLink to='/'>
                  <button className='cursor-pointer' >Login</button>
                </NavLink>
              )
            }
          </div>
           <div className="block md:hidden">
            {mobileOpen ?  <X onClick={()=>setIsMobileOpen(!mobileOpen)}/>:
            <MenuIcon onClick={()=>setIsMobileOpen(!mobileOpen)} className=''/>}
           </div>
          
        </nav>
      </section>
      {mobileOpen&& (
            <div className="flex flex-col bg-white shadow-2xl w-full  absolute top-14 z-110 ">
              <div className="flex flex-col  ">
            <ul className='flex  flex-col gap-5  shadow-2xl px-5  w-[110%]  py-2'>
              {navLinks.map((link) => (
                <div className="" key={link.Lable}>
                  <NavLink onClick={()=>setIsMobileOpen(!mobileOpen)} to={link.link} className={({ isActive }) =>
                    isActive ? 'text-orange-600' : 'text-black'
                  } >
                    <li key={link.Lable} className='  font-bold font-[Roboto] text-xl  py-2   cursor-pointer'>{link.Lable}</li>
                  </NavLink>
                </div>
              ))}
            </ul>
            </div>
               <div onClick={()=>setIsMobileOpen(!mobileOpen)} className="  shadow-2xl px-5 bg-white py-2 font-[Roboto] hover:bg-blue-700 hover:text-white cursor-pointer font-bold text-xl text-black  ">
            {
              user && user.id ? (
                <button className='cursor-pointer' onClick={() => navigate('/profile')}>Profile</button>
              ) : (
                <NavLink to='/'>
                  <button className='cursor-pointer' >Login</button>
                </NavLink>
              )
            }
          </div>
            </div>
          )}
    </div>
  )
}

export default Header