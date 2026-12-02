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
  const navigate = useNavigate();

  // Mount animation
  useEffect(() => {
    setMounted(true);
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
            "Invalid credentials. Please check your email and password.",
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
    <div className="page flex min-h-[calc(100vh-72px)] items-center justify-center px-gutter py-8">
      <div
        className={`w-full max-w-md transition-all duration-700 transform ${
          mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        {/* Logo and Title */}
        <div className="mb-8">
          <span className="eyebrow">Sign in</span>
          <h1 className="mt-4 font-display text-[2.75rem] font-extrabold tracking-[-0.06em] leading-none text-ink">
            ImageLore
          </h1>
          <p className="mt-3 text-ink-70">
            Welcome back. Log in to keep creating.
          </p>
        </div>

        {/* Login Form */}
        <div
          className={`bg-white rounded-panel p-7 md:p-8 border border-ink-12 shadow-card transition-all duration-700 delay-200 transform ${
            mounted ? "scale-100" : "scale-95"
          }`}
        >
          <h2 className="text-2xl font-bold text-ink mb-6 text-center ">
            Login
          </h2>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-brand-danger/10 border border-brand-danger/30 rounded-soft animate-shake">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-brand-danger mr-2" />
                <p className="text-brand-danger text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-brand-live/10 border border-brand-live/30 rounded-soft ">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-brand-live mr-2 " />
                <p className="text-brand-live text-sm">{success}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Email Field */}
              <div className="transition-all duration-300 hover:transform hover:scale-[1.01]">
                <label
                  htmlFor="email"
                  className="block text-base font-medium text-ink-70 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      fieldErrors.email ? "text-brand-danger" : "text-ink-70"
                    }`}
                  />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-paper border text-base ${
                      fieldErrors.email
                        ? "border-brand-danger/50 focus:ring-brand-danger"
                        : "border-ink-12 focus:ring-orange-deep"
                    } rounded-soft pl-11 pr-4 py-3 text-ink placeholder-ink-50 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 hover:border-ink-12`}
                    placeholder="Enter your email"
                    required
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-2 text-sm text-brand-danger flex items-center animate-fade-in">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div className="transition-all duration-300 hover:transform hover:scale-[1.01]">
                <label
                  htmlFor="password"
                  className="block text-base font-medium text-ink-70 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      fieldErrors.password ? "text-brand-danger" : "text-ink-70"
                    }`}
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full bg-paper border text-base ${
                      fieldErrors.password
                        ? "border-brand-danger/50 focus:ring-brand-danger"
                        : "border-ink-12 focus:ring-orange-deep"
                    } rounded-soft pl-11 pr-12 py-3 text-ink placeholder-ink-50 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 hover:border-ink-12`}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-ink-60 hover:text-ink-70 transition-colors duration-300 hover:scale-110"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-2 text-sm text-brand-danger flex items-center animate-fade-in">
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
                    className="w-4 h-4 bg-ink-08 border-ink-12 rounded text-orange-deep focus:ring-orange-deep focus:ring-2 transition-all duration-300 group-hover:border-ink"
                  />
                  <label
                    htmlFor="remember"
                    className="ml-2 text-sm text-ink-70 group-hover:text-ink-70 transition-colors duration-300"
                  >
                    Remember me
                  </label>
                </div>
                <Link
                  to="/forgot-password"
                  className="text-sm text-orange-deep hover:text-orange-deep transition-all duration-300 hover:scale-105"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className={`btn btn-primary w-full ${
                  loading
                    ? "opacity-70 cursor-not-allowed hover:scale-100"
                    : " hover:scale-105 active:scale-95"
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5 mr-2" />
                    Logging in...
                  </>
                ) : (
                  <span className="">Login</span>
                )}
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center transition-all duration-300">
            <p className="text-ink-70">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-orange-deep hover:text-orange-deep font-medium transition-all duration-300 hover:scale-105 inline-block"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-ink-50 text-sm mt-6 transition-all duration-700 delay-300">
          By logging in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default Login;
