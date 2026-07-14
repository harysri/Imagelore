//client/src/Pages/Login.jsx
//updated login page with animations and better error handling

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import toast from "react-hot-toast";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({
    email: "",
    password: "",
  });
  const [mounted, setMounted] = useState(false);
  const [sparkleAnimation, setSparkleAnimation] = useState(false);
  const navigate = useNavigate();

  // Mount animation
  useEffect(() => {
    setMounted(true);

    // Sparkle animation on mount
    setSparkleAnimation(true);
    const timer = setTimeout(() => setSparkleAnimation(false), 1000);

    return () => clearTimeout(timer);
  }, []);

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    // Reset previous errors
    setFieldErrors({ email: "", password: "" });

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
      isValid = false;
    }

    // Password validation
    if (!formData.password) {
      errors.password = "Password is required";
      isValid = false;
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear field-specific error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors({
        ...fieldErrors,
        [name]: "",
      });
    }
    // Clear general error
    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setError("");
    setSuccess("");

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle different error statuses
        if (response.status === 400) {
          setError(data.message || "Invalid email or password");
          toast.error(data.message || "Login failed");
        } else if (response.status === 401) {
          setError(
            "Invalid credentials. Please check your email and password."
          );
          toast.error("Invalid credentials");
        } else if (response.status === 429) {
          setError("Too many login attempts. Please try again later.");
          toast.error("Too many attempts");
        } else if (response.status === 500) {
          setError("Server error. Please try again later.");
          toast.error("Server error");
        } else {
          setError(data.message || "Something went wrong. Please try again.");
          toast.error(data.message || "Login failed");
        }
        return;
      }

      // Success handling
      if (data.token && data.user) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setSuccess("Login successful! Redirecting...");
        toast.success("Welcome back!");

        // Wait a moment to show success message before redirecting
        setTimeout(() => {
          navigate("/imagecreation");
        }, 1500);
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      // Network errors or other exceptions
      console.error("Login error:", err);
      setError(err.message || "Network error. Please check your connection.");
      toast.error("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-6 py-12 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-500 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-pink-500 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 4}s`,
              opacity: 0.3,
            }}
          />
        ))}
      </div>

      <div
        className={`w-full max-w-md transition-all duration-700 transform ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        {/* Logo and Title */}
        <div className="text-center mb-8 relative">
          <div className="flex items-center justify-center mb-4">
            <Sparkles
              className={`w-10 h-10 text-purple-400 mr-2 transition-all duration-700 ${
                sparkleAnimation ? "scale-125 rotate-12" : ""
              }`}
            />
            <h1 className="text-4xl font-bold text-white animate-gradient bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent bg-300%">
              ImageLore
            </h1>
          </div>
          <p className="text-slate-300 text-lg transition-all duration-700 delay-100">
            Welcome back! Please login to your account
          </p>
        </div>

        {/* Login Form */}
        <div
          className={`bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 shadow-2xl transition-all duration-700 delay-200 transform ${
            mounted ? "scale-100" : "scale-95"
          }`}
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center animate-pulse-subtle">
            Login
          </h2>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg animate-shake">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg animate-glow">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-400 mr-2 animate-bounce-subtle" />
                <p className="text-green-300 text-sm">{success}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Email Field */}
              <div className="transition-all duration-300 hover:transform hover:scale-[1.01]">
                <label
                  htmlFor="email"
                  className="block text-base font-medium text-slate-300 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      fieldErrors.email ? "text-red-400" : "text-slate-400"
                    }`}
                  />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-slate-700/50 border text-base ${
                      fieldErrors.email
                        ? "border-red-500/50 focus:ring-red-500"
                        : "border-slate-600 focus:ring-purple-500"
                    } rounded-lg pl-11 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 hover:border-purple-400/50`}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-2 text-sm text-red-400 flex items-center animate-fade-in">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="transition-all duration-300 hover:transform hover:scale-[1.01]">
                <label
                  htmlFor="password"
                  className="block text-base font-medium text-slate-300 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      fieldErrors.password ? "text-red-400" : "text-slate-400"
                    }`}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full bg-slate-700/50 border text-base ${
                      fieldErrors.password
                        ? "border-red-500/50 focus:ring-red-500"
                        : "border-slate-600 focus:ring-purple-500"
                    } rounded-lg pl-11 pr-12 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 hover:border-purple-400/50`}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors duration-300 hover:scale-110"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-2 text-sm text-red-400 flex items-center animate-fade-in">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Remember Me and Forgot Password */}
              <div className="flex items-center justify-between transition-all duration-300">
                <div className="flex items-center group cursor-pointer">
                  <input
                    type="checkbox"
                    id="remember"
                    className="w-4 h-4 bg-slate-700 border-slate-600 rounded text-purple-600 focus:ring-purple-500 focus:ring-2 transition-all duration-300 group-hover:border-purple-400"
                  />
                  <label
                    htmlFor="remember"
                    className="ml-2 text-sm text-slate-300 group-hover:text-slate-200 transition-colors duration-300"
                  >
                    Remember me
                  </label>
                </div>
                <Link
                  to="/forgot-password"
                  className="text-sm text-purple-400 hover:text-purple-300 transition-all duration-300 hover:scale-105"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg py-3 rounded-lg transition-all duration-300 transform shadow-lg animate-gradient-button ${
                  loading
                    ? "opacity-70 cursor-not-allowed hover:scale-100"
                    : "hover:from-purple-700 hover:to-pink-700 hover:scale-105 hover:shadow-purple-500/50 active:scale-95"
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5 mr-2" />
                    Logging in...
                  </>
                ) : (
                  <span className="animate-pulse-soft">Login</span>
                )}
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center transition-all duration-300">
            <p className="text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-purple-400 hover:text-purple-300 font-medium transition-all duration-300 hover:scale-105 inline-block"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-slate-500 text-sm mt-6 transition-all duration-700 delay-300">
          By logging in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>

      {/* Add CSS animations to global or component styles */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          10%,
          30%,
          50%,
          70%,
          90% {
            transform: translateX(-5px);
          }
          20%,
          40%,
          60%,
          80% {
            transform: translateX(5px);
          }
        }

        @keyframes glow {
          0%,
          100% {
            box-shadow: 0 0 5px rgba(34, 197, 94, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.6);
          }
        }

        @keyframes pulse-subtle {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        @keyframes bounce-subtle {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-soft {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.02);
          }
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-gradient {
          animation: gradient 3s ease infinite;
        }

        .animate-gradient-button {
          background-size: 200% 200%;
          animation: gradient 2s ease infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }

        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }

        .animate-bounce-subtle {
          animation: bounce-subtle 1s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        .animate-pulse-soft {
          animation: pulse-soft 2s ease-in-out infinite;
        }

        .bg-300% {
          background-size: 300% 300%;
        }
      `}</style>
    </div>
  );
};

export default Login;
