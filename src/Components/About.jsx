import React from 'react'

function About() {
  return (
    <div className='w-full h-screen '>
        <section className='w-full '>
            <div className="relative bg-black mt-10">
                <div className=""><img className='w-full h-150 object-cover opacity-35' src="./Images/pexels-mayumi-maciel-686681543-18322258_11zon.webp" alt="" /></div>
                <div className="absolute top-10 md:top-0 left-15 md:left-[30%]">
                 <h2 className='text-white text-2xl md:text-5xl font-serif mt-4'>Welcome To Smart Tours </h2>
                 <div className="absolute top-20 md:top-50  md:left-30">

                 <p className="mt-10 text-white text-xl md:text-2xl font-[Roboto]">Started to make Travel Easy for everyone</p>
                 <p className="mt-5 text-white text-xl md:text-2xl font-[Roboto]">Help you see the world without high costs</p>
                 <p className="mt-5 text-white text-xl md:text-2xl font-[Roboto]">Connect with Partners across the globe</p>
                 </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default About