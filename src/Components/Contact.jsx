import React from 'react'
function Contact() {
  return (
    <div className='w-full h-auto mb-10'>
      <section className='w-full h-auto md:h-200 flex justify-center items-start mt-10'>
          <div className="bg-white w-90 md:w-200  p-10 rounded-xl flex flex-col items-center shadow-2xl shadow-blue-300 ">
            <div className="">
              <h2 className='text-xl md:text-2xl font-semibold'>Connect With Us On</h2>
            </div>
            <div className="flex flex-col md:flex-row justify-start md:justify-around w-full mt-5">
              <div className="">
                <h2 className='text-lg md:text-xl '>Address</h2>
                <div className="">
                  <h2 className='font-thin text-lg mt-2 py-1'>173 Street Cafe Saddar </h2>
                  <h2 className='font-thin text-lg mt-2 py-1'>Rawalpindi, Punjab Pakistan</h2>
                  <p className='font-thin text-lg mt-2 py-1'>Business Hours</p>
                  <p className='font-thin text-lg mt-2 py-1'>9:00 AM To 6:00 PM </p>
                </div>
              </div>
              <div className="flex flex-col justify-center mt-5 md:mt-0 ">
                <h2 className='text-xl text-start md:text-center  '>Email Us On </h2>
                <div className=" shadow-2xl p-3 md:p-5 w-76 md:w-80 mt-4 rounded-xl">
                 <form action="flex flex-col text-xl">
                  <label htmlFor="" className='block font-bold'>Email Us</label>
                  <input className='block  py-1 w-full border-2 rounded-2xl px-3 mt-3 border-blue-300' type="text" readOnly  value='contact@gmail.com'/>
                  <label className='block font-bold mt-3 ' htmlFor="">Write Tour Message</label>
                  <textarea className='block border-2 mt-3 px-2 border-blue-300 rounded-2xl' cols={35} rows={5}/>
                  <input type="button"className='w-full bg-blue-400 mt-2 py-1 rounded cursor-pointer hover:bg-blue-600 text-white' value='Submit' />
                  </form>   
                </div>
              </div>
            </div>
          </div>
      </section>
    </div>
  )
}

export default Contact