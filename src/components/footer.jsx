import { useTheme } from "../context/themeContext";
import { Link } from "react-router-dom";
import {
  FaYoutube,
  FaTwitter,
  FaFacebook,
  FaLinkedin,
  FaGlobe,
  FaDownload,
} from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import Quickref from "./quickref";
import { useState, useEffect } from "react";


export default function Footer() {
  const { theme } = useTheme();
  const youTube = "https://youtube.com/@TheJavaScriptSchool";
  const faceBook = "https://web.facebook.com/";
  const Twitter = "https://x.com/";
  const linkedIn = "https://www.linkedin.com/";
  const GitHub = "https://github.com/osita-dev";

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isAppInstalled, setIsAppInstalled] = useState(false);

  const checkAppInstallation = () => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;

    if (isStandalone) {
      setIsAppInstalled(true);
      localStorage.setItem("isAppInstalled", "true");
    } else {
      setIsAppInstalled(false);
      localStorage.removeItem("isAppInstalled");
    }
  };

  const checkBrowserCompatibility = () => {
    const userAgent = navigator.userAgent.toLowerCase();

    if (userAgent.includes("iphone") || userAgent.includes("ipad")) {
      alert("PWA installation is not available on iOS at the moment.");
      return false;
    }

    if (userAgent.includes("chrome")) {
      const chromeVersion = parseInt(userAgent.match(/chrome\/(\d+)/)?.[1] || "0", 10);
      if (chromeVersion < 76) {
        alert(
          "Your Chrome browser version is outdated. Please update to the latest version to install the app."
        );
        return false;
      }
      return true;
    }

    alert("Your browser is not supported for PWA installation.");
    return false;
  };

  useEffect(() => {
    const storedInstallationState = localStorage.getItem("isAppInstalled");
    setIsAppInstalled(storedInstallationState === "true");

    checkAppInstallation();

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      console.log("App successfully installed!");
      setIsAppInstalled(true);
      localStorage.setItem("isAppInstalled", "true");
    };

    const handleFocus = () => {
      checkAppInstallation();
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  const handleInstall = () => {
    if (!checkBrowserCompatibility()) return;

    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === "accepted") {
          console.log("User accepted the install prompt");
          setIsAppInstalled(true);
          localStorage.setItem("isAppInstalled", "true");
        } else {
          console.log("User dismissed the install prompt");
        }
        setDeferredPrompt(null);
      });
    } else {
      alert("App Already Installed");
    }
  };

  return (
    <footer
      className={`w-full mt-12 border-t transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-900 text-gray-100 border-gray-800"
          : "bg-white text-gray-900 border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand / About */}
        <div className="space-y-3">
          <div className="text-2xl font-extrabold tracking-tight">TheJavaScriptSchool</div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Learn JavaScript from zero to full-stack — practical projects, clear paths, and a
            developer-first community.
          </p>

          {/* PWA install CTA */}
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={handleInstall}
              disabled={isAppInstalled}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition ${
                isAppInstalled
                  ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                  : "bg-yellow-600 text-white hover:bg-yellow-700"
              }`}
            >
              <FaDownload />
              {isAppInstalled ? "App Installed" : "Download App"}
            </button>
            <div className="text-xs text-gray-500">Offline-ready & fast</div>
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-3">
          <div className="text-sm font-semibold">Link Up With Us</div>
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={() => window.open(GitHub, "_blank", "noopener,noreferrer")}
              aria-label="GitHub"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FaGithub className="text-xl" />
            </button>

            <button
              onClick={() => window.open(youTube, "_blank", "noopener,noreferrer")}
              aria-label="YouTube"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FaYoutube className="text-xl text-red-500" />
            </button>

            <button
              onClick={() => window.open(linkedIn, "_blank", "noopener,noreferrer")}
              aria-label="LinkedIn"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FaLinkedin className="text-xl text-blue-600" />
            </button>

            <button
              onClick={() => window.open(Twitter, "_blank", "noopener,noreferrer")}
              aria-label="Twitter/X"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FaTwitter className="text-xl text-blue-400" />
            </button>

            <button
              onClick={() => window.open(faceBook, "_blank", "noopener,noreferrer")}
              aria-label="Facebook"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FaFacebook className="text-xl text-blue-600" />
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <div className="text-sm font-semibold">Quick Links</div>
          <div className="flex flex-col gap-2 mt-2 text-sm">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <Link to="/support" className="hover:underline">
              Support
            </Link>
            <Link to="/about" className="hover:underline">
              About Us
            </Link>
            <Link to="/faq" className="hover:underline">
              FAQ
            </Link>
            <Link to="/developer" className="hover:underline">
              Developer
            </Link>
            <Quickref />
            <Link to="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:underline">
              Terms of Service
            </Link>
            <Link to="/cookie" className="hover:underline">
              Cookie Policy
            </Link>
            <Link to="/sitemap" className="hover:underline">
              Sitemap
            </Link>
          </div>
        </div>

        {/* Extra / Globe / Ads */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 px-3 py-2 border rounded-md">
              <FaGlobe />
              <span className="text-sm">English</span>
            </div>
          </div>

          <div className="mt-3">
            <div className="text-sm text-gray-500">© {new Date().getFullYear()} TheJavaScriptSchool</div>
            <div className="text-xs text-gray-400 mt-1">All rights reserved.</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
