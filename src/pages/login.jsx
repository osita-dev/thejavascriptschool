import React, { useState, useContext } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Header from "../components/header";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/themeContext";
import { AuthContext } from "../context/authContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SiJavascript } from "react-icons/si";

export default function Login() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { login, loading } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  // Handle Input Change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value.trimStart(), // Prevent leading spaces while typing
    }));
  };

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedEmail = formData.email.trim();
    const trimmedPassword = formData.password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      toast.error("Both email and password are required");
      return;
    }

    try {
      await login(trimmedEmail, trimmedPassword, navigate);
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.message || "Login failed");
    }
  };

  const inputBase =
    "w-full rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 transition";
  const lightInput = "bg-white border border-gray-300 text-gray-900 focus:ring-blue-400";
  const darkInput = "bg-gray-800 border border-gray-700 text-gray-100 focus:ring-yellow-400";

  return (
    <>
      <Header />

      <main className={`min-h-[70vh] flex items-center justify-center px-4 py-12`}>
        <section
          className={`w-full max-w-md rounded-xl shadow-lg overflow-hidden transition-colors duration-200
            ${theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"}`}
        >
          <div className="p-6">
            <div className="flex flex-col items-center gap-4 mb-4">
              {/* <img src="images/login.svg" alt="Login logo" className="w-36" /> */}
              <SiJavascript className="text-6xl text-yellow-400" />
              <h2 className="text-2xl font-semibold">Welcome back</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Sign in to your account at TheJavaScriptSchool</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="sr-only" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="johndoe@gmail.com"
                  className={`${inputBase} ${theme === "dark" ? darkInput : lightInput}`}
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Password with eye toggle */}
              <div className="relative">
                <label className="sr-only" htmlFor="password">Password</label>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className={`${inputBase} ${theme === "dark" ? darkInput : lightInput} pr-12`}
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md font-semibold transition
                    ${loading ? "bg-gray-400 cursor-not-allowed text-white" : "bg-yellow-400 hover:bg-yellow-500 text-black"}`}
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </div>

              {/* Links */}
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <Link to="/register" className="hover:underline">
                  Not registered?
                </Link>
                <Link to="/forgot" className="hover:underline">
                  Forgot password?
                </Link>
              </div>
            </form>

            {/* optional terms / other */}
            <div className="mt-6 text-center text-xs text-gray-400">
              By logging in you agree to TheJavaScriptSchool's Terms of Service.
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
