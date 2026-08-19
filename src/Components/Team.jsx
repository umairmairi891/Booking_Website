import React,{useEffect} from "react";
import { Users,Award,Globe, PhoneCall,Mail,Plane} from "lucide-react";

import 'aos/dist/aos.css';
import AOS from 'aos'
function Team() {
  useEffect(() => {
            AOS.init({
                duration: 1200
            })
        },[])
  const teamMembers = [
    {
      id: 1,
      name: "Ali Hassan",
      role: "Founder & CEO",
      image: "/Images/team1.jpg",
      about:
        "Ali founded Smart Tours with a vision to make travel affordable and enjoyable for everyone.",
    },
    {
      id: 2,
      name: "Sarah Khan",
      role: "Travel Consultant",
      image: "/Images/team2.jpg",
      about:
        "Sarah specializes in creating customized international travel packages.",
    },
    {
      id: 3,
      name: "Ahmed Raza",
      role: "Flight Booking Manager",
      image: "/Images/team3.jpg",
      about:
        "Ahmed helps customers find the best flight deals with leading airlines.",
    },
    {
      id: 4,
      name: "Emily Johnson",
      role: "Customer Support",
      image: "/Images/team4.jpg",
      about:
        "Emily provides 24/7 assistance to ensure every journey is stress-free.",
    },
    {
      id: 5,
      name: "Usman Tariq",
      role: "Tour Guide",
      image: "/Images/team5.jpg",
      about:
        "Usman has guided travelers through Pakistan's most beautiful destinations for over eight years.",
    },
    {
      id: 6,
      name: "Sophia Williams",
      role: "Marketing Manager",
      image: "/Images/team6.jpg",
      about:
        "Sophia promotes exciting travel experiences and exclusive seasonal offers.",
    },
  ];

  const stats = [
    { icon: <Users size={40} />, number: "50+", label: "Travel Experts" },
    { icon: <Plane size={40} />, number: "15K+", label: "Trips Organized" },
    { icon: <Globe size={40} />, number: "150+", label: "Destinations" },
    { icon: <Award size={40} />, number: "10+", label: "Years Experience" },
  ];

  return (
    <div className="bg-gray-50">


      <section className="relative h-[500px]">
        <img
          src="/Images/pexels-mayumi-maciel-686681543-18322258.webp"
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center px-5">

          <h1 className="text-5xl md:text-7xl text-white font-bold">
            Meet Our Team
          </h1>

          <p className="mt-6 text-xl text-gray-200 max-w-3xl">
            Passionate travel professionals dedicated to making every journey
            memorable, affordable, and stress-free.
          </p>

        </div>
      </section>


      <section className="max-w-7xl mx-auto py-24 px-6">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <img data-aos='fade-right'
            src="/Images/team-office.jpg"
            alt=""
            className="rounded-3xl shadow-2xl h-[500px] object-cover w-full"
          />

          <div data-aos='fade-left'>

            <h2 className="text-4xl font-bold mb-8">
              We Love Helping People Travel
            </h2>

            <p className="text-gray-600 text-lg leading-9">
              Our experienced travel consultants, booking specialists,
              customer support representatives, and destination experts work
              together to provide unforgettable travel experiences.
            </p>

            <p className="mt-6 text-gray-600 text-lg leading-9">
              From booking flights and hotels to planning complete vacation
              packages, our team is committed to helping you travel with
              confidence.
            </p>

          </div>

        </div>

      </section>


      <section className="bg-blue-900 py-20">

        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 px-6">

          {stats.map((item) => (
            <div data-aos='fade-up'
              key={item.label}
              className="text-center bg-white/10 rounded-3xl p-8 text-white"
            >
              <div className="flex justify-center text-yellow-400">
                {item.icon}
              </div>

              <h2 className="text-4xl font-bold mt-5">
                {item.number}
              </h2>

              <p className="mt-3">
                {item.label}
              </p>

            </div>
          ))}

        </div>

      </section>


      <section className="max-w-7xl mx-auto py-24 px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Our Professionals
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {teamMembers.map((member) => (

            <div data-aos='fade-up'
              key={member.id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:-translate-y-2 hover:shadow-2xl duration-300"
            >

              <img
                src={member.image}
                alt={member.name}
                className="w-full h-80 object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {member.name}
                </h3>

                <p className="text-blue-700 font-semibold mt-2">
                  {member.role}
                </p>

                <p className="text-gray-600 mt-5 leading-7">
                  {member.about}
                </p>

                <div className="flex gap-4 mt-6">

                  <button className="bg-blue-700 text-white p-3 rounded-full hover:bg-blue-800">
                    <Mail size={18} />
                  </button>

                  <button className="bg-green-600 text-white p-3 rounded-full hover:bg-green-700">
                    <PhoneCall size={18} />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>


      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-24">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 data-aos='fade-right' className="text-5xl font-bold text-white">
            Let Our Team Plan Your Next Adventure
          </h2>

          <p data-aos='fade-left' className="text-blue-100 text-lg mt-6">
            Whether you're planning a family vacation, business trip,
            honeymoon, or solo adventure, we're here to make your travel
            experience smooth from start to finish.
          </p>

          <button data-aos='fade-up' className="mt-10 bg-white text-blue-700 font-bold px-10 py-4 rounded-full hover:bg-gray-100 duration-300">
            Contact Our Team
          </button>

        </div>

      </section>

    </div>
  );
}

export default Team;