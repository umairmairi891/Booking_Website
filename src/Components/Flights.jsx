import { ArrowRight, PlaneTakeoffIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import toast,{Toaster} from 'react-hot-toast'
import { useNavigate , useOutletContext} from 'react-router-dom'

import 'aos/dist/aos.css';
import AOS from 'aos'
function Flights() {

  const {addToCart, currentuser}=useOutletContext()
  const [flightData, setFlightDate] = useState([])
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [airline, setAirline] = useState('All')
  const [confirm, setConfirm]=useState(false)
  const category = ['All', 'Domestic', 'International']
  const Airlines =[ 'All' ,...flightData.map((c)=>c.airline)]
  
  
const navigate=useNavigate()
useEffect(() => {
          AOS.init({
              duration: 1200
          })
      },[])
  useEffect(() => {
    const toastID='Flight Toast Id' 
    async function handleFlightapi() {
      toast.loading('Loading Flights',{id: toastID})
      try {
        const flightAPi = await fetch('/api/flights')
        const result = await flightAPi.json()
        setFlightDate(result)
        toast.dismiss(toastID)
           
      } catch (error) {
        console.log(error);
      
      }
    }
    handleFlightapi()
  }, [setFilter, setSearch, setAirline])


  const hanldeBook=()=>{
    setConfirm(true)
  }

  const filteredFlights = flightData.filter((f) => {
    const matchCaterogy = filter == 'All' || f.type === filter.toLowerCase()
    const matchSearch = f.flight_number.toLowerCase().includes(search.toLowerCase())
    const matchAirline = airline == 'All' || f.airline.toLowerCase() === airline.toLowerCase()
    return matchCaterogy && matchSearch && matchAirline 
  })


if (!currentuser) {
  return (
    <div className="w-full h-screen text-center mt-20 flex justify-center items-center flex-col ">
      <h1 className="text-3xl font-bold">
        Login Required
      </h1>
      <p className='mt-5'>
        Please login to book flights.
      </p>
      <button onClick={()=>navigate('/')} className='mt-3 text-xl font-[Lato] cursor-pointer px-3 py-1 rounded-2xl bg-blue-600 w-50'>Login</button>
    </div>
  );
}
  
  return (
    <div className='w-full h-auto mt-10 '>
      <Toaster position='top-right' gutter={10} containerStyle={{
        top:280,
        right:800
      }}
      toastOptions={{style:{background:'blue', color:'white'}}} />
      <section className='flex '>
        <div className="flex flex-col w-full ">
          <h2 className='text-2xl md:text-3xl text-center font-[Roboto]'>Welcome To Our Flight Booking</h2>
          <div className=" flex flex-col md:flex-row items-center gap-5 md:gap-0 md:justify-around w-full mt-10 mb-5">
            <select onChange={(e)=>setAirline(e.target.value)} className='px-3 cursor-pointer flex  py-2 md:py-2 bg-blue-800 rounded w-80 md:w-50 focus:border-none outline-none text-white transition' value={airline}  >
              {Airlines.map((air) => (
                <option  className='hover:bg-indigo-800 bg-indigo-950 hover:cursor-pointer cursor-pointer' value={air}>{air}</option>
              ))}
            </select>
              <input placeholder='Search Flight Number' type="text" className='px-4 py-1 border-2 border-blue-500 rounded-4xl w-80 md:w-90' value={search} onChange={(e) => setSearch(e.target.value)} />
            <ul className='flex px-3 py-1 overflow-hidden space-x-5 items-center border-2 border-black rounded-3xl'>
              {category.map((cat) => (
                <li className={`bg-indigo-600 px-4 py-1 rounded text-white cursor-pointer ${cat === filter ? 'bg-indigo-950 transition' : 'bg-indigo-600'}`} onClick={() => setFilter(cat)}>{cat}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className='w-full h-auto'>

        <div className="mb-10 mt-10">
          <div className="">
            {filteredFlights.length === 0 ? (
              <div className="">
                
              </div>
              
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5  px-5">
                {filteredFlights.map((flights) => (
                  <div data-aos='fade-up' key={flights.id} className="shadow-2xl p-5 rounded-2xl">
                    <div className="flex justify-between">
                    <h2 className='text-2xl font-[Roboto]'>{flights.airline}</h2>
                    <img className='w-30 h-20  object-cover rounded' src={flights.logo_img} alt="Logo" />
                    
                    
                    </div>
                    <div className="flex justify-between items-center mt-3 px-2 bg-green-300">
                     <h2 className='text-xl font-semibold font-[Itel]'>{flights.flight_number}</h2>
                    <h2 className=' font-thin font-[Itel] text-xl'>{flights.type.toUpperCase()}</h2>
                    </div>
                    <div className="flex w-full gap-4 justify-around items-center mt-5 text-lg md:text-xl font-[Lato]">
                      <div className="flex flex-col">
                        <span>From  {flights.origin.city} : {flights.origin.code}</span>
                        <span>D Time : {flights.departure_time}</span>
                      </div>
                      <div className="">
                        <span><PlaneTakeoffIcon /></span>
                      </div>
                      <div className="flex flex-col ">
                        <span>To {flights.destination.city} : {flights.destination.code}</span>
                        <span>A Time {flights.arrival_time}</span>
                      </div>
                    </div>
                    <div className="flex text-xl justify-between font-[Lato] mt-3 px-3">
                      <p>{flights.duration}</p>
                      <p>{flights.stops}</p>
                    </div>
                    <div className="flex flex-col md:flex-row gap-5 md:gap-0 justify-between font-[Lato] text-xl font-semibold mt-5">
                      <p className='bg-yellow-400 px-3 py-1 rounded'>{`Price ${flights.price_pkr} PKR`}</p>
                      <p className='bg-gray-700 text-white px-3 py-1 rounded'>{`Available Seats ${flights.seats_available} `}</p>
                    </div>
                    <button className='bg-blue-950 text-white px-3 py-1 mt-4 rounded font-[Roboto] cursor-pointer ' onClick={()=>addToCart(flights)}>Book Now</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
         {confirm && (
          <div className="w-full fixed bg-black/50 inset-0 z-110 flex justify-center items-center ">
            <div className="bg-white p-5 rounded-2xl">
              <h1 className='text-xl font-[Roboto]'>Are You Sure To Want to Book Flight</h1>
              <div className="flex justify-between mt-2 ">
              <button className='bg-red-500 text-white px-3 py-1 rounded cursor-pointer' onClick={()=>setConfirm(!confirm)}>Cancel</button>
              <button  className='bg-blue-800 px-3 py-1 cursor-pointer rounded-xl text-white' >Confirm</button>
              </div>
            </div>
          </div>
         )}
      </section>
    </div>
  )
}

export default Flights