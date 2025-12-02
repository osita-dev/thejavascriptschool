import { MdOutlineDesktopWindows, MdOutlineRemoveRedEye, MdOutlineSmartphone } from "react-icons/md";
import { FaChrome } from "react-icons/fa6";
import { BsPatchCheck } from "react-icons/bs";
import { FaUsers } from "react-icons/fa";
import { MdOutlineSecurity } from "react-icons/md";
import { useTheme } from "../context/themeContext";

export default function FeatureHome() {
  const { theme } = useTheme();

  const coreFeatures = [
    {
      id: "grow",
      icon: <BsPatchCheck className="text-2xl text-yellow-500" />,
      title: "GROW",
      text: "Advance your skills and confidence as you build real-world projects step-by-step.",
    },
    {
      id: "collaborate",
      icon: <FaUsers className="text-2xl text-indigo-500" />,
      title: "COLLABORATE",
      text: "Learn together with like-minded developers, share ideas, and grow as a community.",
    },
    {
      id: "security",
      icon: <MdOutlineSecurity className="text-2xl text-amber-600" />,
      title: "SECURITY",
      text: "Enjoy a secure, reliable platform that keeps your progress safe and accessible.",
    },
  ];

  const deviceFeatures = [
    {
      id: "device",
      icon: <MdOutlineDesktopWindows className="text-2xl text-gray-700" />,
      title: "Use On Any Device",
      text: "Access TheJavaScriptSchool seamlessly on mobile, tablet, or desktop.",
    },
    {
      id: "retina",
      icon: <MdOutlineRemoveRedEye className="text-2xl text-gray-700" />,
      title: "Retina Ready",
      text: "Enjoy crisp visuals on all modern high-resolution screens.",
    },
    {
      id: "responsive",
      icon: <MdOutlineSmartphone className="text-2xl text-gray-700" />,
      title: "Fully Responsive",
      text: "Smooth experience across all screen sizes.",
    },
    {
      id: "browser",
      icon: <FaChrome className="text-2xl text-red-500" />,
      title: "Browser-Compatible",
      text: "Works flawlessly across major browsers.",
    },
  ];

  return (
    <section className={`max-w-full mx-auto px-4 py-12 transition-colors duration-300 ${theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"}`}>
      {/* Header */}
      <div className="mb-8 text-center">
        <h3 className="text-lg font-semibold uppercase tracking-wider">Features</h3>
        <div className="mt-2 w-28 h-2 mx-auto bg-yellow-400 rounded-full" />
      </div>

      {/* Intro */}
      <p className="max-w-3xl mx-auto text-center text-sm md:text-base text-gray-600 dark:text-gray-300 mb-10">
        TheJavaScriptSchool empowers aspiring developers with a structured, all-in-one platform to learn full-stack JavaScript, collaborate, and grow practical skills.
      </p>

      {/* Core feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {coreFeatures.map((f) => (
          <article
            key={f.id}
            className={`flex flex-col gap-4 p-6 rounded-xl shadow-sm transform transition hover:shadow-md hover:-translate-y-1 ${theme === "dark" ? "bg-gray-800" : "bg-white"}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-yellow-50">{f.icon}</div>
              <h4 className="text-lg font-semibold">{f.title}</h4>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">{f.text}</p>
          </article>
        ))}
      </div>

      {/* Device / compatibility block */}
      <div className="mb-10 text-center">
        <h4 className="text-xl font-semibold mb-4">📱 Why It Works Everywhere</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deviceFeatures.map((d) => (
            <div
              key={d.id}
              className={`p-6 rounded-lg flex flex-col items-start gap-4 transition hover:shadow-md ${theme === "dark" ? "bg-gray-800" : "bg-white shadow-sm"}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-md bg-gray-100">{d.icon}</div>
                <div className="text-base font-semibold">{d.title}</div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">{d.text}</p>
            </div>
          ))}
        </div>
      </div>

     
    </section>
  );
}
