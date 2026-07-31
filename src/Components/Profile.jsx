import React,{useState} from 'react'
import { useInRouterContext, useOutletContext, useNavigate } from 'react-router-dom'

function Profile() {
   const { currentuser, handleLogout,isCartOpen,setIsCartOpen } = useOutletContext(); 
   
   const navigate = useNavigate()
   function logout() {
      handleLogout()
      navigate('/login')
   }

   return (
      <div className='w-full h-full '>
         <section className='w-full px-5 md:px-0 items-center flex justify-center mt-10'>
            <div className="shadow-2xl p-10 w-4xl rounded border-2 border-mist-500 flex justify-center flex-col items-center">
               <div className="">
                  <h1 className='text-4xl font-bold  font-[Roboto]'>My Profile</h1>
               </div>
               <div className="mt-3 ">
                  <h1 className='text-2xl font-semibold font-[Itel]'>Welcome {currentuser.name}</h1>
                  <p className="mt-3 text-xl font-[Lato]">Email <span>{currentuser.email}</span></p>
               </div>
               <div className="flex  flex-col md:flex-row gap-5 mt-5 text-xl font-[Roboto]">
                  <button onClick={()=>setIsCartOpen(true)} className='px-4 py-2 bg-indigo-600 rounded text-white cursor-pointer hover:bg-indigo-800'>My Packages</button>
                  <button className='px-4 py-2 bg-violet-600 rounded text-white cursor-pointer hover:bg-indigo-800'>My Bookings</button>
               </div>
               <div className="" >
                  <button onClick={logout} className='px-4 py-2 bg-stone-800 text-white rounded font-semibold mt-4 cursor-pointer hover:bg-stone-950'>Logout</button>
               </div>
            </div>
         </section>
      </div>
   )
}

export default Profile