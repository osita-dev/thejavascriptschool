// ProblemSection.jsx
import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaClock, FaRandom, FaRoad } from "react-icons/fa";
import { useTheme } from "../context/themeContext";

export default function ProblemSection() {
  const { theme } = useTheme();

  return (
    <section
      className={`w-full py-16 ${
        theme === "dark"
          ? "bg-gradient-to-r from-gray-900 to-gray-800 text-gray-100"
          : "bg-gradient-to-r from-yellow-50 to-yellow-100 text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-10">
          {/* Left: icon + heading + paragraph + CTA */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left gap-5">
            <div
              className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${
                theme === "dark" ? "bg-yellow-500 text-black" : "bg-yellow-400 text-black"
              }`}
            >
              <FaExclamationTriangle className="text-2xl" />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold leading-tight">
              The Problem
            </h2>

            <p className="max-w-xl text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              Most beginners waste months jumping from scattered YouTube videos, confused tutorials, and incomplete roadmaps.{" "}
              <strong>TheJavaScriptSchool</strong> fixes that with a clear path, one mentor-style explanation at a time.
            </p>

            <div className="mt-2">
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-md font-semibold shadow-md
                  bg-black text-white hover:bg-gray-800 transition"
              >
                See the Roadmap
              </Link>
            </div>
          </div>

          {/* Right: small cards — visual pain points */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div
              className={`p-4 rounded-lg shadow-md border ${
                theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md flex items-center justify-center bg-yellow-100 text-yellow-600">
                  <FaClock />
                </div>
                <div>
                  <div className="font-semibold">Wasted Time</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Months lost jumping from tutorial to tutorial.</div>
                </div>
              </div>
            </div>

            <div
              className={`p-4 rounded-lg shadow-md border ${
                theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md flex items-center justify-center bg-yellow-100 text-yellow-600">
                  <FaRandom />
                </div>
                <div>
                  <div className="font-semibold">Scattered Resources</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">No single path — everything feels messy and incomplete.</div>
                </div>
              </div>
            </div>

            <div
              className={`p-4 rounded-lg shadow-md border sm:col-span-2 ${
                theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md flex items-center justify-center bg-yellow-100 text-yellow-600">
                  <FaRoad />
                </div>
                <div>
                  <div className="font-semibold">No Mentor Guidance</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Learners need mentor-style guidance — not just isolated videos.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* subtle divider / highlight */}
        <div className="mt-8 flex justify-center">
          <div className="w-28 h-1 rounded-full bg-yellow-400 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
