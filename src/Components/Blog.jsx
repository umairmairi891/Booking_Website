import React, { useState } from "react";
import { Calendar, User, Search, ArrowRight, Clock } from "lucide-react";

function Blog() {
  const [search, setSearch] = useState("");

  const blogs = [
    {
      id: 1,
      title: "10 Beautiful Places You Must Visit in Northern Pakistan",
      author: "Smart Tours",
      date: "August 2, 2026",
      readTime: "6 min read",
      image:
        "/Images/pexels-osama-bin-younis-2155482845-33784883.webp",
      description:
        "Discover breathtaking mountains, lakes, and valleys in Pakistan's northern regions.",
    },
    {
      id: 2,
      title: "How to Find Cheap Flights in 2026",
      author: "Travel Expert",
      date: "July 28, 2026",
      readTime: "5 min read",
      image:
        "/Images/pexels-gianluca-pugliese-556984722-16771428.webp",
      description:
        "Learn simple strategies that can save you thousands on domestic and international flights.",
    },
    {
      id: 3,
      title: "Dubai Travel Guide for First-Time Visitors",
      author: "Sarah Khan",
      date: "July 20, 2026",
      readTime: "7 min read",
      image:
        "/Images/pexels-dimitri-baret-3505176-18318725.webp",
      description:
        "Everything you need to know before exploring Dubai's iconic attractions.",
    },
    {
      id: 4,
      title: "Top 8 Family Vacation Destinations",
      author: "Smart Tours",
      date: "July 15, 2026",
      readTime: "4 min read",
      image:
        "/Images/pexels-rajkumar-bhandari-392990022-14763491.webp",
      description:
        "These destinations offer unforgettable experiences for every member of the family.",
    },
    {
      id: 5,
      title: "Travel Packing Checklist You Should Never Ignore",
      author: "Travel Expert",
      date: "July 10, 2026",
      readTime: "5 min read",
      image:
        "/Images/pexels-mayumi-maciel-686681543-18322258.webp",
      description:
        "Avoid common packing mistakes with this essential travel checklist.",
    },
    {
      id: 6,
      title: "Best Time to Visit Europe",
      author: "John Smith",
      date: "June 28, 2026",
      readTime: "8 min read",
      image:
        "/Images/pexels-gianluca-pugliese-556984722-16771428.webp",
      description:
        "Find out which months are perfect for visiting Europe's most popular destinations.",
    },
  ];

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-50">

      {/* Hero */}

      <section className="relative h-[450px]">
        <img
          src="/Images/pexels-mayumi-maciel-686681543-18322258.webp"
          className="w-full h-full object-cover"
          alt=""
        />

        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center">

          <h1 className="text-white text-5xl md:text-7xl font-bold">
            Travel Blog
          </h1>

          <p className="text-white mt-6 text-xl">
            Travel Tips • Destination Guides • Inspiration
          </p>

          <div className="mt-10 bg-white rounded-full px-5 py-3 flex items-center w-[90%] md:w-[500px]">

            <Search className="text-gray-500" />

            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-4 flex-1 outline-none"
            />

          </div>

        </div>

      </section>

      {/* Featured Blog */}

      <section className="max-w-7xl mx-auto py-20 px-6">

        <h2 className="text-4xl font-bold mb-10">
          Featured Article
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-center bg-white rounded-3xl overflow-hidden shadow-lg">

          <img
            src="/Images/pexels-osama-bin-younis-2155482845-33784883.webp"
            className="h-[450px] w-full object-cover"
            alt=""
          />

          <div className="p-8">

            <h2 className="text-4xl font-bold">
              Explore the Beauty of Northern Pakistan
            </h2>

            <div className="flex flex-wrap gap-6 mt-6 text-gray-500">

              <span className="flex items-center gap-2">
                <User size={18} />
                Smart Tours
              </span>

              <span className="flex items-center gap-2">
                <Calendar size={18} />
                August 2026
              </span>

              <span className="flex items-center gap-2">
                <Clock size={18} />
                8 min read
              </span>

            </div>

            <p className="mt-8 text-gray-600 leading-8">
              From Fairy Meadows to Hunza Valley and Skardu, Northern
              Pakistan offers breathtaking landscapes, crystal-clear lakes,
              and unforgettable adventures for every traveler.
            </p>

            <button className="mt-8 bg-blue-700 text-white px-8 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-800">
              Read Article
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

      </section>

      {/* Latest Articles */}

      <section className="max-w-7xl mx-auto pb-24 px-6">

        <h2 className="text-4xl font-bold mb-12">
          Latest Articles
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {filteredBlogs.map((blog) => (

            <div
              key={blog.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl duration-300 hover:-translate-y-2"
            >

              <img
                src={blog.image}
                className="w-full h-60 object-cover"
                alt=""
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {blog.title}
                </h3>

                <div className="flex justify-between text-sm text-gray-500 mt-4">

                  <span className="flex items-center gap-2">
                    <User size={15} />
                    {blog.author}
                  </span>

                  <span className="flex items-center gap-2">
                    <Calendar size={15} />
                    {blog.date}
                  </span>

                </div>

                <p className="mt-5 text-gray-600 leading-7">
                  {blog.description}
                </p>

                <button className="mt-6 text-blue-700 font-semibold flex items-center gap-2 hover:gap-3 duration-300">
                  Read More
                  <ArrowRight size={18} />
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Newsletter */}

      <section className="bg-blue-900 py-24">

        <div className="max-w-3xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold text-white">
            Never Miss a Travel Story
          </h2>

          <p className="text-blue-100 mt-6 text-lg">
            Subscribe to receive travel guides, exclusive offers, and destination inspiration directly in your inbox.
          </p>

          <div className="mt-10 flex flex-col md:flex-row gap-4">

            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-xl bg-white outline-none"
            />

            <button className="bg-yellow-400 hover:bg-yellow-500 px-8 py-4 rounded-xl font-bold">
              Subscribe
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Blog;