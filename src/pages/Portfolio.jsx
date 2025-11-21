import { useState } from "react";
import { Eye, Palette, Home, Building } from "lucide-react";
import port1 from "../assets/port1.jpg"
import port2 from "../assets/port2.jpg"
import port3 from "../assets/port3.jpg"
import port4 from "../assets/port4.jpg"
import port5 from "../assets/port5.jpg"
import port6 from "../assets/port6.jpg"
import hero from "../assets/video.gif"

export default function Portfolio() {
  const allWorks = [
    {
      category: "Interior",
      title: "Modern Living Room",
      img: port1,
    },
    {
      category: "Exterior",
      title: "Elegant House Exterior",
      img: port2,
    },
    {
      category: "Commercial",
      title: "Office Renovation Project",
      img:port3,
    },
    {
      category: "Interior",
      title: "Artistic Bedroom Wall",
      img: port4,
    },
    {
      category: "Exterior",
      title: "Villa Painting Finish",
      img: port5,
    },
    {
      category: "Commercial",
      title: "Cafe Makeover",
      img: port6, 
    },
  ];

  const [filter, setFilter] = useState("All");

  const categories = ["All", "Interior", "Exterior", "Commercial"];

  const filteredWorks =
    filter === "All"
      ? allWorks
      : allWorks.filter((work) => work.category === filter);

  return (
    <section className="bg-gray-50 text-gray-800">
      <div
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
         style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-2xl">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Portfolio
            </span>
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-200 leading-relaxed mb-8">
            Explore some of our finest painting projects — where creativity and
            craftsmanship meet perfection.
          </p>

          <button className="px-8 py-3 text-lg bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
            View Projects
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-10">
          Our Recent Works
        </h2>
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full border-2 transition-all duration-300 ${
                filter === cat
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-transparent"
                  : "border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work, i) => (
            <div
              key={i}
              className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={work.img}
                alt={work.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-all duration-500">
                <h3 className="text-xl font-semibold mb-2">{work.title}</h3>
                <p className="text-sm text-gray-300 mb-4">{work.category}</p>
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full hover:scale-105 transition-transform">
                  <Eye className="w-4 h-4" />
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 text-center">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              icon: (
                <Palette className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
              ),
              title: "Creative Designs",
              text: "Our designs combine artistic flair with technical perfection.",
            },
            {
              icon: <Home className="w-12 h-12 mx-auto mb-4 text-yellow-300" />,
              title: "Perfect Finishes",
              text: "We use premium paints and expert techniques for lasting beauty.",
            },
            {
              icon: (
                <Building className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
              ),
              title: "Diverse Projects",
              text: "From cozy homes to large commercial spaces — we do it all.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all duration-300"
            >
              {item.icon}
              <h4 className="text-2xl font-semibold mb-2">{item.title}</h4>
              <p className="text-gray-200">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="py-20 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Have a Project in Mind?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Let's collaborate to create something beautiful together. We’ll bring
          your ideas to life with precision and passion.
        </p>
        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg hover:scale-105 transition-transform">
          Start Your Project
        </button>
      </div>
    </section>
  );
}
