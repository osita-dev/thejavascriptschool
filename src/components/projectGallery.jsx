import { useTheme } from "../context/themeContext";
import { FaExternalLinkAlt, FaBook } from "react-icons/fa";

const projects = [
  {
    name: "Calculator",
    description: "A simple, responsive calculator built with HTML, CSS & JS.",
    previewLink: "https://yourdomain.com/calculator",
    tutorialLink: "/projects/calculator-tutorial",
  },
  {
    name: "Todo App",
    description: "Organize your tasks with this interactive Todo app using JS.",
    previewLink: "https://yourdomain.com/todo",
    tutorialLink: "/projects/todo-tutorial",
  },
  {
    name: "Weather App",
    description: "Fetch live weather data from an API and display dynamically.",
    previewLink: "https://yourdomain.com/weather",
    tutorialLink: "/projects/weather-tutorial",
  },
  {
    name: "Mini Dashboard",
    description: "A small analytics dashboard built with JS and chart libraries.",
    previewLink: "https://yourdomain.com/dashboard",
    tutorialLink: "", // no tutorial yet
  },
];

export default function ProjectGallery() {
  const { theme } = useTheme();

  return (
    <section
      className={`max-w-6xl mx-auto px-4 py-12 transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Header */}
      <div className="mb-8 text-center">
        <h3 className="text-lg font-semibold uppercase tracking-wider">Project Gallery</h3>
        <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          See real projects built from scratch. Click preview to interact, or follow tutorials if available.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project, idx) => (
          <article
            key={idx}
            className={`flex flex-col gap-4 p-6 rounded-xl shadow-sm transform transition hover:shadow-md hover:-translate-y-1 ${
              theme === "dark" ? "bg-gray-800" : "bg-white"
            }`}
          >
            <h4 className="text-lg font-semibold">{project.name}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-300">{project.description}</p>

            <div className="mt-auto flex flex-col gap-2">
              <a
                href={project.previewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-yellow-600 hover:underline"
              >
                <FaExternalLinkAlt /> Preview
              </a>
              {project.tutorialLink && (
                <a
                  href={project.tutorialLink}
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:underline"
                >
                  <FaBook /> Tutorial
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
