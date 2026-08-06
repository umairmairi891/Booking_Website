import React from "react";
import {
  Globe,
  Plane,
  Hotel,
  ShieldCheck,
  Clock,
  Users,
  Star,
  MapPinned,
} from "lucide-react";

function About() {
  const services = [
    {
      icon: <Plane size={40} />,
      title: "Flight Booking",
      desc: "Book domestic and international flights at affordable prices.",
    },
    {
      icon: <Hotel size={40} />,
      title: "Hotel Reservations",
      desc: "Choose from thousands of luxury and budget-friendly hotels.",
    },
    {
      icon: <MapPinned size={40} />,
      title: "Tour Packages",
      desc: "Explore beautiful destinations with customized travel packages.",
    },
  ];

  const features = [
    {
      icon: <ShieldCheck size={32} />,
      title: "Trusted Booking",
    },
    {
      icon: <Clock size={32} />,
      title: "24/7 Support",
    },
    {
      icon: <Users size={32} />,
      title: "Thousands of Happy Travelers",
    },
    {
      icon: <Globe size={32} />,
      title: "Worldwide Destinations",
    },
  ];

  return (
    <div className="w-full bg-gray-50">

      {/* Hero Section */}

      <section className="relative h-[600px]">
        <img
          src="/pexels-mayumi-maciel-686681543-18322258_11zon.webp"
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center px-5">
          <h1 className="text-5xl md:text-7xl text-white font-bold">
            About Smart Tours
          </h1>

          <p className="text-gray-200 mt-8 max-w-3xl text-lg md:text-2xl leading-9">
            We believe travelling should be simple, affordable, and unforgettable.
            Our mission is to connect travelers with amazing destinations around
            the world through reliable booking services.
          </p>
        </div>
      </section>


      <section className="max-w-7xl mx-auto py-24 px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <img
            src="/pexels-dimitri-baret-3505176-18318725_11zon.webp"
            alt=""
            className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
          />
          <div>
            <h2 className="text-4xl font-bold mb-8">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-9 text-lg">
              Smart Tours is a modern travel booking platform dedicated to
              helping travelers discover incredible destinations with ease.
              Whether you're planning a family vacation, honeymoon,
              business trip, or solo adventure, we provide affordable flights,
              premium hotels, and exciting tour packages tailored to your needs.
            </p>

            <p className="mt-6 text-gray-600 leading-9 text-lg">
              With our trusted airline partners and travel experts, we ensure
              every journey is smooth from booking to arrival.
            </p>

          </div>

        </div>

      </section>


      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-16">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {services.map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl     hover:-translate-y-2 duration-300 cursor-pointer">
                <div className="text-blue-700 flex justify-center mb-5">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>
                <p className="mt-4 text-gray-600 leading-8">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-blue-900 text-white">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-16">
            Why Choose Smart Tours?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            {features.map((feature) => (

              <div
                key={feature.title}
                className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center"
              >

                <div className="flex justify-center text-yellow-400 mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-semibold">
                  {feature.title}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h1 className="text-5xl font-bold text-blue-700">
                50K+
              </h1>
              <p className="mt-3 text-gray-600">
                Happy Travelers
              </p>
            </div>
            <div>
              <h1 className="text-5xl font-bold text-blue-700">150+</h1>
              <p className="mt-3 text-gray-600">
                Countries
              </p>
            </div>
            <div>
              <h1 className="text-5xl font-bold text-blue-700">
                500+
              </h1>
              <p className="mt-3 text-gray-600">
                Tour Packages
              </p>
            </div>
            <div>
              <h1 className="text-5xl font-bold text-blue-700">
                4.9
              </h1>
              <div className="flex justify-center mt-3 text-yellow-400">
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
                <Star fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Ahmed Khan",
                review:
                  "Booking flights was incredibly easy. Everything was smooth and affordable.",
              },
              {
                name: "Sarah Ali",
                review:
                  "The tour package exceeded my expectations. Excellent customer support.",
              },
              {
                name: "John Smith",
                review:
                  "Highly recommended. Great prices and amazing travel experience.",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-3xl p-8 shadow-lg">
                <div className="flex text-yellow-400 mb-5">
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                  <Star fill="currentColor" />
                </div>
                <p className="text-gray-600 italic leading-8">
                  "{item.review}"
                </p>
                <h3 className="mt-6 font-bold text-xl">
                  {item.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-blue-700 py-24">
        <div className="text-center text-white px-5">
          <h2 className="text-5xl font-bold">
            Ready For Your Next Adventure?
          </h2>
          <p className="mt-6 text-xl max-w-3xl mx-auto">
            Discover incredible destinations, compare the best prices, and book
            your next journey with confidence.
          </p>
          <button className="mt-10 bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 duration-300">
            Explore Destinations
          </button>
        </div>
      </section>
    </div>
  );
}

export default About;