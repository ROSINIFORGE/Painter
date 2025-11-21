import {
  Brush,
  Home,
  Building,
  Palette,
  Wrench,
  Sparkles,
  Smile,
} from "lucide-react";
import serv1 from "../assets/service1.jpg";
import serv2 from "../assets/services2.jpg";
import serv3 from "../assets/services3.jpg";
import serv4 from "../assets/services4.jpg";
import serv5 from "../assets/services5.jpg";
import serv6 from "../assets/services6.jpg";
import hero from "../assets/office.jpg";

export default function Services() {
  const services = [
    {
      title: "Interior Painting",
      desc: "Transform your interiors with creative color schemes, textured finishes, and lasting beauty.",
      img: serv1,
      icon: <Home className="w-10 h-10 text-blue-600" />,
    },
    {
      title: "Exterior Painting",
      desc: "Enhance and protect your property with durable, weather-resistant coatings and flawless finishes.",
      img: serv2,
      icon: <Building className="w-10 h-10 text-blue-600" />,
    },
    {
      title: "Commercial Projects",
      desc: "From offices to stores, we deliver professional results that impress clients and boost branding.",
      img: serv3,
      icon: <Wrench className="w-10 h-10 text-blue-600" />,
    },
    {
      title: "Custom Wall Art",
      desc: "Add creativity to your walls with personalized murals, textures, and artistic touches.",
      img: serv4,
      icon: <Palette className="w-10 h-10 text-blue-600" />,
    },
    {
      title: "Furniture Refinishing",
      desc: "We restore, polish, and repaint furniture to make them look brand new and stylish again.",
      img: serv5,
      icon: <Brush className="w-10 h-10 text-blue-600" />,
    },
    {
      title: "Maintenance & Touch-ups",
      desc: "Keep your spaces looking fresh year-round with scheduled painting maintenance services.",
      img: serv6,
      icon: <Sparkles className="w-10 h-10 text-blue-600" />,
    },
  ];

  return (
    <section className="bg-gray-50">
      <div
        className="relative h-[90vh] flex flex-col justify-center bg-fixed items-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${hero})` }}
      >
         <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
       
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">Our Services</h1>
          <p className="text-lg max-w-2xl mx-auto text-gray-200">
            Delivering professional painting solutions that bring your spaces to
            life — with creativity, precision, and passion.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden group transition-all duration-500"
            >
              <div className="relative">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 rounded-full p-3 shadow-md">
                  {s.icon}
                </div>
              </div>
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {s.title}
                </h3>
                <p className="text-gray-600 mb-4">{s.desc}</p>
                <button className="px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-md hover:scale-105 transition-transform">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white py-20 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            How We Work
          </h2>
          <div className="grid md:grid-cols-4 gap-10">
            {[
              {
                step: "1",
                title: "Consultation",
                text: "We start by understanding your goals, preferences, and project needs.",
              },
              {
                step: "2",
                title: "Color Planning",
                text: "Our experts help you choose the perfect colors and finishes.",
              },
              {
                step: "3",
                title: "Execution",
                text: "Our skilled painters deliver top-quality results on time.",
              },
              {
                step: "4",
                title: "Final Review",
                text: "We ensure every detail meets our quality and your satisfaction.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gradient-to-b from-blue-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="text-5xl font-extrabold text-blue-600 mb-4">
                  {item.step}
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-10">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Aditi Sharma",
                quote:
                  "They completely transformed our living room! The colors and finish are perfect. Highly professional and friendly team.",
              },
              {
                name: "Rohan Mehta",
                quote:
                  "Superb work on our office renovation. Everything was on time and beyond our expectations.",
              },
              {
                name: "Priya Singh",
                quote:
                  "Best painting service we’ve ever hired. Attention to detail, neatness, and creativity — all 10/10!",
              },
            ].map((review, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform"
              >
                <Smile className="w-10 h-10 mx-auto mb-4 text-yellow-300" />
                <p className="italic mb-4">“{review.quote}”</p>
                <h4 className="font-semibold text-white">{review.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center py-20 bg-gray-100">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
          Ready to Transform Your Space?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Let’s bring your vision to life with professional painting, creative
          color combinations, and a touch of perfection.
        </p>
        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform">
          Get a Free Quote
        </button>
      </div>
    </section>
  );
}
