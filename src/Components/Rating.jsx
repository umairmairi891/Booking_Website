import React from "react";
import { Star, Quote, Users, Award, Globe } from "lucide-react";

function Rating() {
  const reviews = [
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
  ];

  const ratings = [
    { stars: 5, percent: 88 },
    { stars: 4, percent: 9 },
    { stars: 3, percent: 2 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 0 }
  ];

  return (
    <div className="bg-gray-50">

      <section className="relative h-[60vh]">
        <img
          src="/Images/pexels-mayumi-maciel-686681543-18322258.webp"
          alt=""
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center px-5">

            <h1 className="text-5xl md:text-7xl text-white font-bold mb-5">
              Customer Ratings
            </h1>

            <p className="text-gray-200 text-xl">
              Trusted by thousands of travelers around the world.
            </p>

          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-20 px-6">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          <div className="text-center">

            <h2 className="text-7xl font-bold text-blue-700">
              4.9
            </h2>

            <div className="flex justify-center my-4">
              {[1,2,3,4,5].map((star)=>(
                <Star
                  key={star}
                  className="fill-yellow-400 text-yellow-400 w-8 h-8"
                />
              ))}
            </div>

            <p className="text-gray-600 text-lg">
              Based on 12,450 verified customer reviews.
            </p>

          </div>

          <div>

            {ratings.map((item)=>(
              <div
                key={item.stars}
                className="flex items-center gap-4 mb-5"
              >
                <span className="w-16 font-semibold">
                  {item.stars} Star
                </span>

                <div className="flex-1  bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-yellow-400 h-4 rounded-full"
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>

                <span className="font-semibold">
                  {item.percent}%
                </span>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Statistics */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-blue-50 rounded-3xl p-10 text-center shadow">

              <Users className="mx-auto text-blue-700 w-12 h-12 mb-4" />

              <h2 className="text-5xl font-bold text-blue-700">
                25K+
              </h2>

              <p className="text-gray-600 mt-3">
                Happy Travelers
              </p>

            </div>

            <div className="bg-green-50 rounded-3xl p-10 text-center shadow">

              <Award className="mx-auto text-green-600 w-12 h-12 mb-4" />

              <h2 className="text-5xl font-bold text-green-600">
                98%
              </h2>

              <p className="text-gray-600 mt-3">
                Customer Satisfaction
              </p>

            </div>

            <div className="bg-orange-50 rounded-3xl p-10 text-center shadow">

              <Globe className="mx-auto text-orange-500 w-12 h-12 mb-4" />

              <h2 className="text-5xl font-bold text-orange-500">
                70+
              </h2>

              <p className="text-gray-600 mt-3">
                Countries Covered
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Reviews */}

      <section className="max-w-7xl mx-auto py-20 px-6">

        <h2 className="text-4xl font-bold text-center mb-14">
          What Our Travelers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review)=>(
            <div
              key={review.id}
              className="bg-white rounded-3xl shadow-lg p-8"
            >
              <Quote className="text-blue-600 mb-5" />

              <p className="text-gray-600 leading-7 mb-6">
                "{review.review}"
              </p>

              <div className="flex mb-4">
                {[...Array(review.rating)].map((_,i)=>(
                  <Star
                    key={i}
                    className="fill-yellow-400 text-yellow-400 w-5 h-5"
                  />
                ))}
              </div>

              <div className="flex items-center gap-4">

                <img
                  src={review.image}
                  alt=""
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold">
                    {review.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {review.country}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="bg-blue-900 py-20">

        <div className="text-center max-w-4xl mx-auto px-6">

          <h2 className="text-5xl text-white font-bold mb-6">
            Share Your Experience
          </h2>

          <p className="text-blue-100 text-xl mb-10">
            We value every traveler. Tell us about your journey and help others
            plan their perfect vacation.
          </p>

          <button className="bg-white text-blue-900 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition">
            Write a Review
          </button>

        </div>

      </section>

    </div>
  );
}

export default Rating;