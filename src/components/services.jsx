import { useTheme } from "../context/themeContext";
import { FaCode, FaLaptopCode, FaPaintBrush, FaComments } from "react-icons/fa";

export default function Services() {
  const { theme } = useTheme();

  const services = [
    {
      title: "Web Design",
      icon: <FaPaintBrush />,
      color: "yellow",
      description: "Beautiful, user-friendly designs that bring ideas to life.",
    },
    {
      title: "Web Development",
      icon: <FaCode />,
      color: "blue",
      description: "Fast, scalable websites with seamless functionality.",
    },
    {
      title: "Programming Support",
      icon: <FaLaptopCode />,
      color: "green",
      description: "Guidance and solutions for coding challenges.",
    },
    {
      title: "Consultation",
      icon: <FaComments />,
      color: "purple",
      description: "Expert advice to shape your project strategy.",
    },
  ];

  return (
    <section
      className={`max-w-6xl mx-auto px-4 py-10 transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="mb-8 text-center">
        <h3 className="text-lg font-semibold uppercase tracking-wider">🛠 Additional Services</h3>
        <div className="mt-2 w-24 h-1 mx-auto bg-yellow-400 rounded-full" />
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, idx) => (
          <div
            key={idx}
            className={`flex flex-col gap-4 p-6 rounded-xl shadow-sm transform transition hover:shadow-md hover:-translate-y-1 ${
              theme === "dark" ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className={`flex items-center gap-4 w-12 h-12 justify-center rounded-lg bg-${service.color}-50 text-${service.color}-600`}>
              {service.icon}
            </div>
            <h4 className="text-lg font-semibold">{service.title}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
