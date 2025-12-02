import { FaUserCircle } from 'react-icons/fa';
import { MdLightMode, MdDarkMode } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/themeContext';
import { useAuth } from '../context/authContext';
import { SiJavascript } from 'react-icons/si';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();

  return (
    <header
      className={`navbar sticky top-0 z-50 w-full flex items-center justify-between px-4 py-2 
        backdrop-blur-sm bg-white/60 dark:bg-gray-900/80 transition-colors duration-300`}
    >
      {/* Logo Section */}
      <div className="logo flex items-center gap-3">
        <div className="image w-10 h-10 flex items-center justify-center bg-yellow-400 rounded-full shadow-md">
          {/* <img src="images/siitecch_1.png" alt="JavaScriptSchool Logo" className="w-6 h-6" /> */}
          <SiJavascript/>
        </div>
        <Link to="/" className="no-underline">
          <h2 className="text-xl font-neuropolitical font-medium text-gray-900 dark:text-white">
            TheJavaScriptSchool
          </h2>
        </Link>
      </div>

      {/* Social / Theme Section */}
      <div className="social-handle flex items-center gap-2">
        {user && (
          <Link to="/dashboard">
            <button
              className="button-hover w-10 h-10 flex items-center justify-center bg-white/20 dark:bg-gray-800/30 
                         rounded-full transition-all duration-150 hover:bg-yellow-400 hover:text-black shadow-md"
            >
              <FaUserCircle className="text-white dark:text-gray-100 text-2xl" />
            </button>
          </Link>
        )}

        <button
          onClick={toggleTheme}
          className="button-hover w-10 h-10 flex items-center justify-center bg-white/20 dark:bg-gray-800/30
                     rounded-full transition-all duration-150 hover:bg-yellow-400 hover:text-black shadow-md"
        >
          {theme === 'light' ? (
            <MdLightMode className="text-white dark:text-gray-100 text-2xl" />
          ) : (
            <MdDarkMode className="text-white dark:text-gray-100 text-2xl" />
          )}
        </button>
      </div>
    </header>
  );
}
