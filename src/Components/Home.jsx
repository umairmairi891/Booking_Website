import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import 'aos/dist/aos.css';
import AOS from 'aos'
function Home() {

    const InternationalDestions = [
        { Name: 'London', img: '../Images/pexels-gianluca-pugliese-556984722-16771428_11zon.webp' },
        { Name: 'NewYork', img: './Images/pexels-dimitri-baret-3505176-18318725_11zon.webp' },
        { Name: 'Paris', img: './Images/pexels-rajkumar-bhandari-392990022-14763491_11zon.webp' }
    ]
    const domesticDestions = [
        { Name: 'Skardu', img: './Images/pexels-osama-bin-younis-2155482845-33784883_11zon.webp' },
        { Name: 'Naran', img: './Images/pexels-afaq-siddiqui-2737235-26221691_11zon.webp' },
        { Name: 'Muree', img: './Images/pexels-salman-rafique-2545763-11586315_11zon.webp' }
    ]
    useEffect(() => {
        AOS.init({
            duration: 1200
        })
    },[])
    return (
        <div className=''>
            <section className="relative  h-100 flex items-center mt-3  overflow-hidden">
                <div className="absolute inset-0 z-0   mx-3 md:mx-0 bg-black ">
                    <img className='w-full h-full  object-cover opacity-35 ' src='./Images/pexels-mayumi-maciel-686681543-18322258_11zon.webp' alt="" loading="eager"
                        fetchPriority="high" />
                </div>

                <div className="relative font-bold text-white left-10 md:left-30">
                    <h2 className='max-w-52 md:max-w-80 text-2xl md:text-3xl mb-5 font-[Itel] leading-12'>Travel Smart With  <span className='mt-5 leading-6 text-4xl font-[Roboto] py-4'>Smart Travel</span></h2>
                    <NavLink to='/flights'>

                        <button className='flex items-center px-4  w-40 py-3 rounded-2xl cursor-pointer justify-between max-w-2xl bg-linear-to-r from-pink-600 to-violet-700 transition hover:bg-linear-to-l hover:from-purple-600 hover:to-gray-600 hover:transition'>
                            <span className='font-[Roboto] text-lg md:text-xl'>Book Now</span>
                            <ArrowRight />
                        </button>
                    </NavLink>
                </div>
            </section>

            <section className='w-full  mt-6 flex justify-center mb-20 '>
                <div className="p-5 bg-white  rounded">
                    <h1 className='text-center font-bold py-4 text-4xl font-[Roboto]'>Our International Destinations</h1>
                    <div  className="grid grid-cols-1 md:grid-cols-3 gap-10 ">
                        {InternationalDestions.map((intl) => (
                            <div data-aos='fade-up' key={intl.Name}  className="shadow-2xl p-4 rounded cursor-pointer hover:scale-110 duration-200">
                                <img loading='lazy' className='w-80 h-60 rounded object-cover ' src={intl.img} alt="" />
                                <h2 className=' mt-3 text-center text-xl font-[Itel]'>{intl.Name}</h2>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className='max-w-7xl mx-auto mt-6 flex justify-center mb-5 '>
                <div className="p-5 bg-white  rounded">
                    <h1 className='text-center font-bold text-4xl font-[Roboto] py-2'>Our Domestice Destinations</h1>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-5">
                        {domesticDestions.map((domsetic) => (
                            <div data-aos='fade-up' key={domsetic.Name} className="shadow-2xl cursor-pointer p-5 rounded hover:scale-110 hover:transition-scale hover:duration-200  ">
                                <img loading='lazy' className='w-80 h-60 rounded object-cover' src={domsetic.img} alt="" />
                                <h2 className='mt-2  text-center text-xl font-[Itel]'>{domsetic.Name}</h2>
                            </div>
                        ))}
                    </div>
                </div>
            </section>


        </div>
    )
}

export default Home