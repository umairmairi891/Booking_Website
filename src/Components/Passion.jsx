import React from "react";
import {
  Heart,
  Globe,
  Plane,
  Users,
  Compass,
  Mountain,
} from "lucide-react";

function Passion() {
  const values = [
    {
      icon: <Heart className="w-10 h-10 text-red-500" />,
      title: "Travel With Heart",
      description:
        "Every journey we create is designed to inspire unforgettable memories, meaningful experiences, and lifelong happiness."
    },
    {
      icon: <Globe className="w-10 h-10 text-blue-600" />,
      title: "Explore the World",
      description:
        "From breathtaking mountains to vibrant cities, we help travelers discover destinations that leave lasting impressions."
    },
    {
      icon: <Users className="w-10 h-10 text-green-600" />,
      title: "Customer First",
      description:
        "Our travelers are our priority. We work hard to provide reliable bookings, excellent support, and stress-free vacations."
    },
    {
      icon: <Plane className="w-10 h-10 text-purple-600" />,
      title: "Affordable Adventures",
      description:
        "We believe everyone deserves to travel. That's why we offer competitive prices without compromising quality."
    }
  ];

  const goals = [
    {
      icon: <Compass className="w-12 h-12 text-indigo-600" />,
      title: "Our Mission",
      text: "To make travel simple, affordable, and enjoyable by connecting people with amazing destinations around the globe."
    },
    {
      icon: <Mountain className="w-12 h-12 text-orange-500" />,
      title: "Our Vision",
      text: "To become the most trusted travel booking platform where every journey begins with confidence and excitement."
    }
  ];

  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="relative h-[80vh]">
        <img
          src="/Images/pexels-mayumi-maciel-686681543-18322258.webp"
          alt="Travel"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center px-5">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Our Passion
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto">
              We don't simply book trips—we create experiences that inspire,
              connect people, and turn dreams into unforgettable adventures.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          <div>
            <img
              src="/Images/pexels-osama-bin-younis-2155482845-33784883.webp"
              className="rounded-3xl shadow-xl"
              alt=""
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Why We Love Travel
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Travel changes perspectives, creates lifelong memories, and
              connects cultures. At Smart Tours, our passion is helping people
              experience the beauty of the world through carefully planned
              journeys.
            </p>

            <p className="text-gray-600 leading-8 mb-5">
              Whether it's a relaxing beach holiday, an exciting city escape,
              or an unforgettable mountain adventure, every booking is handled
              with care and dedication.
            </p>

            <p className="text-gray-600 leading-8">
              Your dream vacation is our motivation, and every happy traveler
              inspires us to continue delivering exceptional travel experiences.
            </p>
          </div>

        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-4">
            What Drives Us
          </h2>

          <p className="text-center text-gray-500 mb-16 max-w-3xl mx-auto">
            Our passion goes beyond booking tickets. We aim to make every
            journey meaningful, affordable, and unforgettable.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 text-center shadow hover:shadow-xl transition"
              >
                <div className="flex justify-center mb-5">
                  {value.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {value.title}
                </h3>

                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Mission Vision */}

      <section className="py-20 bg-blue-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-10">

            {goals.map((goal, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-10 shadow-lg"
              >
                <div className="mb-6">
                  {goal.icon}
                </div>

                <h3 className="text-3xl font-bold mb-5">
                  {goal.title}
                </h3>

                <p className="text-gray-600 leading-8">
                  {goal.text}
                </p>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-blue-900 py-20">

        <div className="max-w-5xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold text-white mb-6">
            Let Our Passion Become Your Next Adventure
          </h2>

          <p className="text-blue-100 text-xl mb-10">
            Every destination has a story waiting to be discovered.
            Let Smart Tours help you write yours.
          </p>

          <button className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold hover:bg-blue-100 transition">
            Start Your Journey
          </button>

        </div>

      </section>

    </div>
  );
}

export default Passion;