import React, { useState, useContext } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Header from "../components/header";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../context/themeContext";
import { AuthContext } from "../context/authContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SiJavascript } from "react-icons/si";

export default function Register() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { signUp, loading } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Input change (prevent leading spaces)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value.trimStart(),
    }));
  };

  // Form submit with validations
  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPassword = formData.password.trim();
    const trimmedConfirmPassword = formData.confirmPassword.trim();

    if (trimmedName.length < 4) {
      toast.error("Full Name must be at least 4 characters long");
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(trimmedEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordPattern.test(trimmedPassword)) {
      toast.error(
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character"
      );
      return;
    }

    if (trimmedPassword !== trimmedConfirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await signUp(trimmedName, trimmedEmail, trimmedPassword, navigate);
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Failed to register. Please try again.");
    }
  };

  const inputBase =
    "w-full rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 transition";
  const lightInput =
    "bg-white border border-gray-300 text-gray-900 focus:ring-blue-400";
  const darkInput =
    "bg-gray-800 border border-gray-700 text-gray-100 focus:ring-yellow-400";

  return (
    <>
      <Header />

      <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <section
          className={`w-full max-w-md rounded-xl shadow-lg overflow-hidden transition-colors duration-200 ${
            theme === "dark" ? "bg-gray-900 text-gray-100" : "bg-white text-gray-900"
          }`}
        >
          <div className="p-6">
            <div className="flex flex-col items-center gap-4 mb-4">
              {/* <img src="images/signup.svg" alt="Register logo" className="w-36" /> */}
              <SiJavascript className="text-6xl text-yellow-400" />
              <h2 className="text-2xl font-semibold">Create your account</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Join TheJavaScriptSchool — learn JavaScript end-to-end.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full name */}
              <div>
                <label className="sr-only" htmlFor="name">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Full Name"
                  className={`${inputBase} ${theme === "dark" ? darkInput : lightInput}`}
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="sr-only" htmlFor="email">
                  Email
                </label>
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

              {/* Password */}
              <div className="relative">
                <label className="sr-only" htmlFor="password">
                  Password
                </label>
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

              {/* Confirm Password */}
              <div className="relative">
                <label className="sr-only" htmlFor="confirmPassword">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className={`${inputBase} ${theme === "dark" ? darkInput : lightInput} pr-12`}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((s) => !s)}
                  aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md font-semibold transition ${
                    loading ? "bg-gray-400 cursor-not-allowed text-white" : "bg-yellow-400 hover:bg-yellow-500 text-black"
                  }`}
                >
                  {loading ? "Registering..." : "Register"}
                </button>
              </div>

              {/* Links */}
              <div className="flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
                <Link to="/login" className="hover:underline">
                  Already have an account? Login
                </Link>
              </div>

              {/* Terms */}
              <div className="mt-4 text-center text-xs text-gray-400">
                By signing up you agree to TheJavaScriptSchool's{" "}
                <Link to="/terms" className="underline">
                  Terms of use
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="underline">
                  Privacy policy
                </Link>
                .
              </div>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
