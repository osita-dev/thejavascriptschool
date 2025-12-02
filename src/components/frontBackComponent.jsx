// HeroSection.jsx
import { Link } from "react-router-dom";
import { FaPlayCircle } from "react-icons/fa";
import { useTheme } from "../context/themeContext";
import { useState } from "react";
import { useAuth } from "../context/authContext";
import img from "../assets/profile.png";
import js from "../assets/js.svg";

export default function HeroSection() {
  const { theme } = useTheme();
  const [showVideo, setShowVideo] = useState(false);
  const { isAuthenticated } = useAuth();

  const openVideo = () => setShowVideo(true);
  const closeVideo = () => setShowVideo(false);

  return (
    <section
      className={`relative w-full ${
        theme === "dark"
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-r from-yellow-50 to-yellow-100 text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="flex-1 flex flex-col gap-6 text-center md:text-left">
          {/* Big headline */}
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Master Full-stack Development with JavaScript
          </h1>

          {/* Simple subtext */}
          <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg max-w-xl mx-auto md:mx-0">
            From frontend to backend — learn by building real projects and ship polished apps.
            <strong className="block md:inline"> TheJavaScriptSchool gives you a clear, practical path.</strong>
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mt-2">
            {isAuthenticated ? (
              <a
                href="https://www.youtube.com/@TheJavaScriptSchool"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-black text-white font-semibold rounded-lg shadow-md hover:bg-gray-800 transition"
              >
                YouTube Channel
              </a>
            ) : (
              <Link
                to="register"
               className="w-full px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-sm hover:bg-yellow-500 hover:shadow-md transition"

              >
                Get Started
              </Link>
            )}

            <button
              onClick={openVideo}
              className="flex items-center gap-2 px-4 py-3 rounded-lg bg-gray-900 text-white hover:bg-gray-800 shadow-md transition"
              aria-label="Play intro video"
            >
              <FaPlayCircle className="text-2xl" />
              <span className="font-medium">Play Intro</span>
            </button>
          </div>
        </div>

        {/* Illustration (kept as you requested) */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src={js}
            alt="programming illustration"
            className="w-full max-w-lg rounded-lg shadow-xl"
            style={{ filter: theme === "dark" ? "brightness(0.9)" : "none" }}
          />
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="relative w-full max-w-3xl bg-white dark:bg-gray-900 rounded-xl shadow-xl overflow-hidden">
            <button
              onClick={closeVideo}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 rounded-full bg-white/80 dark:bg-gray-700 hover:bg-white text-gray-700 dark:text-gray-200 p-2 shadow-sm"
            >
              ✖
            </button>

            <div className="w-full aspect-video">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/ag2vykk9r1I?si=2h43tlTmiTi51YmT"
                title="TheJavaScriptSchool Intro"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
