import React, { useEffect, useState } from 'react'
import { Search, Star, X } from 'lucide-react'
import { useOutletContext } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast'

import 'aos/dist/aos.css';
import AOS from 'aos'
function Packages({setIsCartOpen, cart, ondeleteCart}) {
  const {addToCart, currentuser}=useOutletContext()

  const [data, setData] = useState([])
  const [details, setDetails] = useState(false)
  const [detailsData, setDetailsData] = useState([])
  const [filter, setFilter] = useState('All')
  const [input, setInput] = useState('')
  
      useEffect(() => {
          AOS.init({
              duration: 1200
          })
      },[])

  const ToastId='Loading'
  useEffect(()=>{
    async function hanldeApi() {
      toast.loading('loading Packages',{id:ToastId})
    try {
      const apidata = await fetch('/api/packages')
      const mydata = await apidata.json()
      setData(mydata)
      toast.dismiss(ToastId)
    } catch (err) {

      console.log(err);

    }
  }
  hanldeApi()
},[setFilter])
toast.dismiss(ToastId)
const category = ['All', 'Domestic', 'International']

  function showDetails(id) {
    let newobj = {}
    data.forEach((items) => {
      if (id === items.id) {
        newobj = items
      }
    })
    let updatedObj = [newobj]
    setDetailsData(updatedObj)
    setDetails(true)
  }

  const filteredPackages = data.filter((p) => {
    const matCat = filter == 'All' || p.category == filter.toLowerCase()
    const search = p.title.toLowerCase().includes(input.toLowerCase())
    return matCat && search
  })
if (!currentuser) {
  return (
    <div className="w-full h-screen text-center mt-20 flex justify-center items-center flex-col ">
      <h1 className="text-3xl font-bold">
        Login Required
      </h1>
      <p className='mt-5'>
        Please login to book Packages.
      </p>
      <button onClick={()=>navigate('/')} className='mt-3 text-xl font-[Lato] cursor-pointer px-3 py-1 rounded-2xl bg-blue-600 w-50'>Login</button>
    </div>
  );
}
  return (
    <div className='w-full h-auto'>
            <Toaster position='top-right' gutter={10} containerStyle={{
              top:280,
              right:800
            }}
            toastOptions={{style:{background:'blue', color:'white'}}} />
      <section className='w-full flex justify-center flex-col'>
        <div className=" mt-5 flex flex-col justify-center w-full">
          <h2 className='font-[Roboto] text-2xl md:text-4xl font-bold text-center'>Welcome To Our Packages</h2>
          <div className="flex w-full flex-col md:flex-row gap-5 md:gap-0  items-center md:justify-around mt-10 ">
            <input value={input} onChange={(e) => setInput(e.target.value)} type="text" placeholder='Search Packages' className='px-4 py-2 border-2 border-blue-500 rounded-4xl w-80 md:w-90' /> 
            <ul className='flex px-3 py-1 overflow-hidden space-x-5 items-center border-2 border-black rounded-3xl '>
              {category.map((cat, index) => (
                <li onClick={() => setFilter(cat)} className={`bg-indigo-600 px-4 py-1 rounded text-white cursor-pointer ${cat===filter ? 'bg-indigo-950 transition':'bg-indigo-600'}`} key={index}>{cat}</li>
              ))}
            </ul>
          </div>
        </div>

      </section>
      <section className='w-full h-auto mb-10   mt-10 flex justify-center'>

        <div className="h-auto">
          <div className=" ">
            {filteredPackages.length == 0 ? (
              <div className=""></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 px-5">
                {filteredPackages.map((items) => (
                  <div data-aos='fade-up' key={items.id} className="shadow-xl p-5 rounded border-2 border-mist-200">
                    <img className='w-full h-50 object-cover' src={items.cover_image}  alt="Cover Image" />
                    <h2 className='text-xl font-bold font-[Roboto]'>{items.title}</h2>
                    <h4 className='py-2 font-thin text-lg'>{items.category.toUpperCase()}</h4>
                    <span className='flex font-semibold text-lg items-center'><Star className='mr-3 fill-amber-400 border-0' />{items.rating}</span>
                    <div className="flex justify-between px-4 mt-5">
                      <button className='px-3 py-1 bg-indigo-500 rounded-lg text-white cursor-pointer hover:bg-indigo-800' onClick={() => showDetails(items.id)} >More Details</button>
                      <button  className='bg-gray-700 text-white px-3 py-1  rounded-lg cursor-pointer hover:bg-gray-900'>Buy Now</button>
                    </div>
                  </div>
                ))}
              </div>

            )}

          </div>
        </div>
      </section>
      {details && (
        <section className='inset-0 fixed h-auto bg-black/50  z-110 flex justify-center  items-start md:items-center'>
          <div className="bg-white my-2  w-85 md:w-296 h-180 overflow-auto rounded-xl shadow-2xl  mt-5 md:mt-0 py-3">
            {detailsData.map((items) => (
              <div  key={items.id} className="shadow-xl p-5 rounded ">
                <div className="flex justify-center md:justify-between">
                  <h2 className='text-xl md:text-3xl font-bold font-[Itel]'>Welcome To Smart Travel Packages</h2>
                  <X className='w-10 cursor-pointer transition' onClick={() => setDetails(!details)} />
                </div>
                <img className='mt-5 w-full h-50 object-cover' src={items.cover_image} alt="Cover Image" />
                <h2 className=' text-xl md:text-2xl font-bold font-[Roboto]'>{items.title}</h2>
                <h4 className='py-2 font-thin text-lg'>{items.category.toUpperCase()}</h4>
                <span className='flex font-semibold text-lg items-center font-[Itel]'>Rating :<Star className='mr-3 fill-amber-400 border-0' />{items.rating}</span>
                <div className="flex justify-between mt-2">
                  <h2 className='text-xl font-[Roboto]'>Origin</h2>
                  <span className='text-xl font-[Lato]'>{items.origin_city}</span>
                </div>

                <div className="flex justify-between mt-2">
                  <h2 className='text-xl font-[Roboto]'>Destintion</h2>
                  <span className='text-xl font-[Lato]'>{items.destination}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <h2 className='text-xl font-[Roboto]'>Price</h2>
                  <span className='text-xl font-[Lato]'>{items.price_pkr}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <h2 className='text-xl font-[Roboto]'>Reviews Count</h2>
                  <span className='text-xl font-[Lato]'>{items.reviews_count}</span>
                </div>
                <div className="flex flex-col  mt-2">
                  <h2 className='text-xl md:text-2xl font-[Roboto]'>What Included</h2>
                  <span className='text-xl font-[Lato] flex flex-col md:flex-row gap-5 md:gap-0 mt-2'>{items.included.map((inc) => (
                    <div className="w-full flex  items-center  gap-1  ">
                      <ul>
                        <li className='px-1 w-40 h-10 text-center text-base  rounded text-white font-thin py-1 mr-1 bg-violet-950  '>{inc}</li>
                      </ul>
                    </div>
                  ))}</span>
                </div>
                <div className="mt-5">
                  <h2 className='text-xl md:text-2xl font-[Roboto] font-semibold'>Tour Details</h2>
                  <div className="">
                    {items.itinerary.map((it, index) => (
                      <div key={index} className="text-lg md:text-xl font-[Itel] ">
                        <ul>
                          <li className='shadow-2xl border-2 border-violet-600 m-4 p-2 rounded-2xl'>{`Day : ${it.day} ${it.title} ${it.details} `}</li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default Packages