import { Car, icons, Plane } from 'lucide-react'
import React,{useEffect} from 'react'
import 'aos/dist/aos.css';
import AOS from 'aos'
function Destinations() {
  
    useEffect(() => {
      AOS.init({
        duration: 1200
      })
    }, [])
  const Intldestinations=[
    {icon: <Plane  size={40}/>,
    title:'New York'},
    {icon: <Plane  size={40} />,
    title:'London'},
    {icon: <Plane  size={40}/>,
    title:'Istanbul'},
    {icon: <Plane  size={40}/>,
    title:'Dubai'},
  ]
  const domsDestination=[
    {icon: <Car size={40} />, title:'Hunza' },
    {icon: <Car size={40}/>, title:'Skardu'},
    {icon: <Car size={40}/>, title:'Naran'},
    {icon: <Car size={40}/>, title:'Muree'},
  ]
  return (
    <div className='w-full h-auto '>
      <section className='w-full h-auto md:h-180 py-10 mt-5  bg-gray-300 flex justify-center items-start'>
        <div className="flex flex-col justify-center items-center ">
          <h2 className='text-3xl font-semibold'>Our Destinations</h2>
          <div className=" flex flex-col items-center mt-5">
            <h3 className='text-2xl'>Our International Destinations</h3>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-4  gap-10  ">
            {Intldestinations.map((item)=>(
              <div data-aos='fade-up' className="p-10 w-50 shadow-xl hover:shadow-2xl hover:shadow-black hover:-translate-y-2 cursor-pointer hover:duration-200 rounded-2xl flex items-center flex-col bg-white " key={item.title}>
                <div className="text-yellow-400">{item.icon}</div>
                <h2 className='mt-3 text-xl'>{item.title}</h2>
              </div>
            ))}
          </div>
          </div>
          <div className="flex flex-col items-center mt-10 ">
            <h2 className='text-2xl'>Our Domestic Destinations </h2>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-10">
             {domsDestination.map((item)=>(
               <div data-aos='fade-up' className="p-10 bg-white w-50 flex flex-col items-center rounded-2xl hover:-translate-y-2 hover:duration-200 shadow-xl hover:shadow-2xl hover:shadow-black cursor-pointer">
                    <div className="text-pink-400 ">{item.icon}</div>
                    <h2 className='mt-3 text-xl'>{item.title}</h2>
               </div>
             ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Destinations