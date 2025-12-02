import { useTheme } from "../context/themeContext";
import { FaCircle } from "react-icons/fa";

export default function Roadmap() {
  const { theme } = useTheme();

  const roadmapSteps = [
    { title: "Beginner", description: "Start with JS fundamentals and basic syntax." },
    { title: "DOM", description: "Manipulate the web page using the DOM." },
    { title: "Projects", description: "Apply skills on small real-world projects." },
    { title: "API", description: "Learn how to fetch and use data from APIs." },
    { title: "Backend", description: "Node.js, Express & Database fundamentals." },
    { title: "Advanced JS", description: "Deep dive into ES6+, patterns, and advanced topics." },
    { title: "Fullstack", description: "Combine frontend + backend into full applications." },
  ];

  return (
    <section className={`max-w-full mx-auto px-4 py-12 transition-colors duration-300 ${theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
      <div className="mb-8 text-center">
        <h3 className="text-lg font-semibold uppercase tracking-wider">Roadmap</h3>
        <div className="mt-2 w-28 h-2 mx-auto bg-yellow-400 rounded-full" />
        <p className="mt-4 max-w-3xl mx-auto text-sm md:text-base text-gray-600 dark:text-gray-300">
          Here’s exactly what you’ll learn and the sequence to follow — see the full plan.
        </p>
      </div>

      {/* Timeline */}
      <div className="flex overflow-x-auto gap-6 py-4 px-2">
        {roadmapSteps.map((step, idx) => (
          <div key={idx} className={`flex-none w-40 p-4 rounded-xl shadow-md hover:shadow-lg transition ${theme === "dark" ? "bg-gray-800" : "bg-white"}`}>
            <div className="flex items-center gap-2 mb-2">
              <FaCircle className="text-yellow-400 text-sm" />
              <h4 className="text-md font-semibold">{step.title}</h4>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
