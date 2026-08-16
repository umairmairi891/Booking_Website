import { Star } from 'lucide-react'
import React from 'react'

function Lists() {
  const Customers=[
    {
      id: 1,
      name: "Sarah Johnson",
      country: "United Kingdom",
      rating: 5,
      image: "/Images/user1.jpg",
      review:
        "Absolutely amazing service! Everything from flight booking to hotel reservations was perfectly organized."
    },
    {
      id: 2,
      name: "Ahmed Khan",
      country: "Pakistan",
      rating: 5,
      image: "/Images/user2.jpg",
      review:
        "The customer support team was available throughout my journey. Highly recommended!"
    },
    {
      id: 3,
      name: "Emily Brown",
      country: "Canada",
      rating: 4,
      image: "/Images/user3.jpg",
      review:
        "Affordable prices and excellent travel packages. I'll definitely book my next vacation here."
    }
  ]
  return (
    <div className='w-full h-auto'>
           <section className='w-full h-100 mt-3 bg-gray-500 flex justify-center items-center'>
             <div className="text-white px-4 ">
              <h2 className='text-center text-2xl md:text-4xl font-semibold'>Our Trusted Customers</h2>
              <p className="mt-2 text-center text-xl md:text-2xl">Lists of our  Customers who are trusting on us for better experience </p>
             </div>
           </section>
           <section className='w-full h-auto md:h-100 mt-4 mb-4 bg-taupe-400'>
            <div className="grid grid-cols-1 md:grid-cols-3  gap-5 p-10">
              {Customers.map((items)=>(
                <div className="bg-white p-5 shadow-xl h-70 hover:shadow-2xl rounded-2xl cursor-pointer hover:-translate-y-2 hover:duration-300">
                   <h2 className='text-2xl font-semibold'>{items.name}</h2>
                   <p className="mt-2 text-xl">{items.country}</p>
                   <div className="flex gap-2 mt-2 text-xl">
                    <Star className='fill-yellow-400 text-yellow-400'/>
                   <p className="">{items.rating}</p>
                   </div>
                   <p className="mt-2 text-xl font-thin">{items.review}</p>
                </div>
              ))}
            </div>
           </section>
    </div>
  )
}

export default Lists