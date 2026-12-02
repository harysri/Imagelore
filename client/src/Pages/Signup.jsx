//client/src/Pages/Signup.jsx
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
// Sparkles,
// Mail,
// Lock,
// Eye,
// EyeOff,
// User,
// Loader2,
// AlertCircle,
// CheckCircle,
// Check,
// X,
// } from "lucide-react";
// import toast from "react-hot-toast";

// const Signup = () => {
// const [showPassword, setShowPassword] = useState(false);
// const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// const [formData, setFormData] = useState({
// fullName: "",
// email: "",
// password: "",
// confirmPassword: "",
// });
// const [loading, setLoading] = useState(false);
// const [fieldErrors, setFieldErrors] = useState({
// fullName: "",
// email: "",
// password: "",
// confirmPassword: "",
// });
// const [serverError, setServerError] = useState("");
// const [success, setSuccess] = useState("");
// const [passwordStrength, setPasswordStrength] = useState({
// length: false,
// uppercase: false,
// lowercase: false,
// number: false,
// });
// const navigate = useNavigate();

// // Password validation rules
// const validatePassword = (password) => {
// return {
// length: password.length >= 8,
// uppercase: /[A-Z]/.test(password),
// lowercase: /[a-z]/.test(password),
// number: /\d/.test(password),
// };
// };

// const handleChange = (e) => {
// const { name, value } = e.target;
// setFormData({
// ...formData,
// [name]: value,
// });

// // Clear field-specific error when user starts typing
// if (fieldErrors[name]) {
// setFieldErrors({
// ...fieldErrors,
// [name]: "",
// });
// }

// // Clear server error
// if (serverError) setServerError("");
// if (success) setSuccess("");

// // Validate password in real-time
// if (name === "password") {
// setPasswordStrength(validatePassword(value));
// }

// // Validate password match in real-time
// if (name === "confirmPassword" && formData.password) {
// if (fieldErrors.confirmPassword && value === formData.password) {
// setFieldErrors({
// ...fieldErrors,
// confirmPassword: "",
// });
// }
// }
// };

// const validateForm = () => {
// const errors = {};
// let isValid = true;

// // Reset previous errors
// setFieldErrors({
// fullName: "",
// email: "",
// password: "",
// confirmPassword: "",
// });

// // Full Name validation
// if (!formData.fullName.trim()) {
// errors.fullName = "Full name is required";
// isValid = false;
// } else if (formData.fullName.trim().length < 2) {
// errors.fullName = "Full name must be at least 2 characters";
// isValid = false;
// }

// // Email validation
// const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// if (!formData.email.trim()) {
// errors.email = "Email is required";
// isValid = false;
// } else if (!emailRegex.test(formData.email)) {
// errors.email = "Please enter a valid email address";
// isValid = false;
// }

// // Password validation
// if (!formData.password) {
// errors.password = "Password is required";
// isValid = false;
// } else {
// const passwordValidation = validatePassword(formData.password);
// if (
// !passwordValidation.length ||
// !passwordValidation.uppercase ||
// !passwordValidation.lowercase ||
// !passwordValidation.number
// ) {
// errors.password = "Password does not meet requirements";
// isValid = false;
// }
// }

// // Confirm Password validation
// if (!formData.confirmPassword) {
// errors.confirmPassword = "Please confirm your password";
// isValid = false;
// } else if (formData.password !== formData.confirmPassword) {
// errors.confirmPassword = "Passwords do not match";
// isValid = false;
// }

// setFieldErrors(errors);
// return isValid;
// };

// const handleSubmit = async (e) => {
// e.preventDefault();

// // Reset messages
// setServerError("");
// setSuccess("");

// // Validate form
// if (!validateForm()) {
// toast.error("Please fix the errors in the form");
// return;
// }

// setLoading(true);

// try {
// const response = await fetch("http://localhost:5000/api/auth/signup", {
// method: "POST",
// headers: {
// "Content-Type": "application/json",
// },
// body: JSON.stringify(formData),
// });

// const data = await response.json();

// if (!response.ok) {
// // Handle different error statuses
// if (response.status === 400) {
// // Check if there's a specific field error from backend
// if (data.field) {
// setFieldErrors({
// ...fieldErrors,
// [data.field]: data.message,
// });
// toast.error(data.message);
// } else {
// setServerError(data.message || "Please check your input");
// toast.error(data.message || "Signup failed");
// }
// } else if (response.status === 409) {
// setFieldErrors({
// ...fieldErrors,
// email: data.message || "Email already in use",
// });
// toast.error(data.message || "Email already registered");
// } else if (response.status === 500) {
// setServerError("Server error. Please try again later.");
// toast.error("Server error. Please try again.");
// } else {
// setServerError(data.message || "Something went wrong");
// toast.error(data.message || "Signup failed");
// }
// return;
// }

// // Success handling
// setSuccess("Account created successfully! Redirecting to login...");
// toast.success("Account created successfully!");

// // Wait a moment to show success message before redirecting
// setTimeout(() => {
// navigate("/login");
// }, 2000);
// } catch (error) {
// // Network errors or other exceptions
// console.error("Signup error:", error);
// setServerError("Network error. Please check your connection.");
// toast.error("Connection error. Please try again.");
// } finally {
// setLoading(false);
// }
// };

// const getPasswordStrengthColor = () => {
// const requirementsMet =
// Object.values(passwordStrength).filter(Boolean).length;
// if (requirementsMet === 4) return "text-green-400";
// if (requirementsMet >= 2) return "text-yellow-400";
// return "text-red-400";
// };

// return (
// <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-6 py-12">
// <div className="w-full max-w-md">
// {/* Logo and Title */}
// <div className="text-center mb-8">
// <div className="flex items-center justify-center mb-4">
// <Sparkles className="w-10 h-10 text-purple-400 mr-2" />
// <h1 className="text-4xl font-bold text-white">ImageLore</h1>
// </div>
// <p className="text-slate-300 text-lg">
// Create your account and start creating
// </p>
// </div>

// {/* Signup Form */}
// <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 shadow-2xl">
// <h2 className="text-2xl font-bold text-white mb-6 text-center">
// Sign Up
// </h2>

// {/* Server Error Message */}
// {serverError && (
// <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
// <div className="flex items-center">
// <AlertCircle className="w-5 h-5 text-red-400 mr-2" />
// <p className="text-red-300 text-sm">{serverError}</p>
// </div>
// </div>
// )}

// {/* Success Message */}
// {success && (
// <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
// <div className="flex items-center">
// <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
// <p className="text-green-300 text-sm">{success}</p>
// </div>
// </div>
// )}

// <form onSubmit={handleSubmit}>
// <div className="space-y-5">
// {/* Full Name Field */}
// <div>
// <label
// htmlFor="fullName"
// className="block text-sm font-medium text-slate-300 mb-2"
// >
// Full Name
// </label>
// <div className="relative">
// <User
// className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
// fieldErrors.fullName ? "text-red-400" : "text-slate-400"
// }`}
// />
// <input
// type="text"
// id="fullName"
// name="fullName"
// value={formData.fullName}
// onChange={handleChange}
// className={`w-full bg-slate-700/50 border ${
// fieldErrors.fullName
// ? "border-red-500/50 focus:ring-red-500"
// : "border-slate-600 focus:ring-purple-500"
// } rounded-lg pl-11 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
// placeholder="Enter your full name"
// required
// />
// </div>
// {fieldErrors.fullName && (
// <p className="mt-2 text-sm text-red-400 flex items-center">
// <AlertCircle className="w-4 h-4 mr-1" />
// {fieldErrors.fullName}
// </p>
// )}
// </div>

// {/* Email Field */}
// <div>
// <label
// htmlFor="email"
// className="block text-sm font-medium text-slate-300 mb-2"
// >
// Email Address
// </label>
// <div className="relative">
// <Mail
// className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
// fieldErrors.email ? "text-red-400" : "text-slate-400"
// }`}
// />
// <input
// type="email"
// id="email"
// name="email"
// value={formData.email}
// onChange={handleChange}
// className={`w-full bg-slate-700/50 border ${
// fieldErrors.email
// ? "border-red-500/50 focus:ring-red-500"
// : "border-slate-600 focus:ring-purple-500"
// } rounded-lg pl-11 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
// placeholder="Enter your email"
// required
// />
// </div>
// {fieldErrors.email && (
// <p className="mt-2 text-sm text-red-400 flex items-center">
// <AlertCircle className="w-4 h-4 mr-1" />
// {fieldErrors.email}
// </p>
// )}
// </div>

// {/* Password Field */}
// <div>
// <label
// htmlFor="password"
// className="block text-sm font-medium text-slate-300 mb-2"
// >
// Password
// </label>
// <div className="relative">
// <Lock
// className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
// fieldErrors.password ? "text-red-400" : "text-slate-400"
// }`}
// />
// <input
// type={showPassword ? "text" : "password"}
// id="password"
// name="password"
// value={formData.password}
// onChange={handleChange}
// className={`w-full bg-slate-700/50 border ${
// fieldErrors.password
// ? "border-red-500/50 focus:ring-red-500"
// : "border-slate-600 focus:ring-purple-500"
// } rounded-lg pl-11 pr-12 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
// placeholder="Create a password"
// required
// />
// <button
// type="button"
// onClick={() => setShowPassword(!showPassword)}
// className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors"
// >
// {showPassword ? (
// <EyeOff className="w-5 h-5" />
// ) : (
// <Eye className="w-5 h-5" />
// )}
// </button>
// </div>
// {fieldErrors.password && (
// <p className="mt-2 text-sm text-red-400 flex items-center">
// <AlertCircle className="w-4 h-4 mr-1" />
// {fieldErrors.password}
// </p>
// )}
// </div>

// {/* Confirm Password Field */}
// <div>
// <label
// htmlFor="confirmPassword"
// className="block text-sm font-medium text-slate-300 mb-2"
// >
// Confirm Password
// </label>
// <div className="relative">
// <Lock
// className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
// fieldErrors.confirmPassword
// ? "text-red-400"
// : "text-slate-400"
// }`}
// />
// <input
// type={showConfirmPassword ? "text" : "password"}
// id="confirmPassword"
// name="confirmPassword"
// value={formData.confirmPassword}
// onChange={handleChange}
// className={`w-full bg-slate-700/50 border ${
// fieldErrors.confirmPassword
// ? "border-red-500/50 focus:ring-red-500"
// : "border-slate-600 focus:ring-purple-500"
// } rounded-lg pl-11 pr-12 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
// placeholder="Confirm your password"
// required
// />
// <button
// type="button"
// onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-300 transition-colors"
// >
// {showConfirmPassword ? (
// <EyeOff className="w-5 h-5" />
// ) : (
// <Eye className="w-5 h-5" />
// )}
// </button>
// </div>
// {fieldErrors.confirmPassword && (
// <p className="mt-2 text-sm text-red-400 flex items-center">
// <AlertCircle className="w-4 h-4 mr-1" />
// {fieldErrors.confirmPassword}
// </p>
// )}
// </div>

// {/* Terms and Conditions */}
// <div className="flex items-start">
// <input
// type="checkbox"
// id="terms"
// className="w-4 h-4 mt-1 bg-slate-700 border-slate-600 rounded text-purple-600 focus:ring-purple-500 focus:ring-2"
// required
// />
// <label htmlFor="terms" className="ml-2 text-sm text-slate-300">
// I agree to the{" "}
// <Link
// to="/terms"
// className="text-purple-400 hover:text-purple-300 transition-colors"
// >
// Terms of Service
// </Link>{" "}
// and{" "}
// <Link
// to="/privacy"
// className="text-purple-400 hover:text-purple-300 transition-colors"
// >
// Privacy Policy
// </Link>
// </label>
// </div>

// {/* Signup Button */}
// <button
// type="submit"
// disabled={loading}
// className={`w-full flex items-center justify-center bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg py-3 rounded-lg transition-all duration-300 transform shadow-lg ${
// loading
// ? "opacity-70 cursor-not-allowed hover:scale-100"
// : "hover:from-purple-700 hover:to-pink-700 hover:scale-105 hover:shadow-purple-500/50"
// }`}
// >
// {loading ? (
// <>
// <Loader2 className="w-5 h-5 mr-2 animate-spin" />{" "}
// Creating...
// </>
// ) : (
// "Create Account"
// )}
// </button>
// </div>
// </form>

// {/* Login Link */}
// <div className="mt-6 text-center">
// <p className="text-slate-400">
// Already have an account?{" "}
// <Link
// to="/login"
// className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
// >
// Login
// </Link>
// </p>
// </div>
// </div>

// {/* Password Requirements */}
// <div className="mt-6 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
// <div className="flex items-center justify-between mb-2">
// <p className="text-slate-300 text-sm font-medium">
// Password Requirements:
// </p>
// <span
// className={`text-xs font-medium ${getPasswordStrengthColor()}`}
// >
// {Object.values(passwordStrength).filter(Boolean).length}/4 met
// </span>
// </div>
// <ul className="space-y-2">
// <li className="flex items-center text-sm">
// {passwordStrength.length ? (
// <Check className="w-4 h-4 text-green-400 mr-2" />
// ) : (
// <X className="w-4 h-4 text-red-400 mr-2" />
// )}
// <span
// className={
// passwordStrength.length ? "text-green-300" : "text-slate-400"
// }
// >
// At least 8 characters
// </span>
// </li>
// <li className="flex items-center text-sm">
// {passwordStrength.uppercase ? (
// <Check className="w-4 h-4 text-green-400 mr-2" />
// ) : (
// <X className="w-4 h-4 text-red-400 mr-2" />
// )}
// <span
// className={
// passwordStrength.uppercase
// ? "text-green-300"
// : "text-slate-400"
// }
// >
// One uppercase letter (A-Z)
// </span>
// </li>
// <li className="flex items-center text-sm">
// {passwordStrength.lowercase ? (
// <Check className="w-4 h-4 text-green-400 mr-2" />
// ) : (
// <X className="w-4 h-4 text-red-400 mr-2" />
// )}
// <span
// className={
// passwordStrength.lowercase
// ? "text-green-300"
// : "text-slate-400"
// }
// >
// One lowercase letter (a-z)
// </span>
// </li>
// <li className="flex items-center text-sm">
// {passwordStrength.number ? (
// <Check className="w-4 h-4 text-green-400 mr-2" />
// ) : (
// <X className="w-4 h-4 text-red-400 mr-2" />
// )}
// <span
// className={
// passwordStrength.number ? "text-green-300" : "text-slate-400"
// }
// >
// One number (0-9)
// </span>
// </li>
// </ul>
// <div className="mt-3 pt-3 border-t border-slate-700/50">
// <p className="text-slate-400 text-xs">
// Password must match all requirements to create account
// </p>
// </div>
// </div>
// </div>
// </div>
// );
// };

// export default Signup;
//signup page with animations
//client/src/Pages/Signup.jsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Loader2,
  AlertCircle,
  CheckCircle,
  Check,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
  });
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  // Mount animation
  useEffect(() => {
    setMounted(true);
  }, []);

  // Password validation rules
  const validatePassword = (password) => {
    return {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
    };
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

    // Clear server error
    if (serverError) setServerError("");
    if (success) setSuccess("");

    // Validate password in real-time
    if (name === "password") {
      setPasswordStrength(validatePassword(value));
    }

    // Validate password match in real-time
    if (name === "confirmPassword" && formData.password) {
      if (fieldErrors.confirmPassword && value === formData.password) {
        setFieldErrors({
          ...fieldErrors,
          confirmPassword: "",
        });
      }
    }
  };

  const validateForm = () => {
    const errors = {};
    let isValid = true;

    // Reset previous errors
    setFieldErrors({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    // Full Name validation
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required";
      isValid = false;
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = "Full name must be at least 2 characters";
      isValid = false;
    }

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
    } else {
      const passwordValidation = validatePassword(formData.password);
      if (
        !passwordValidation.length ||
        !passwordValidation.uppercase ||
        !passwordValidation.lowercase ||
        !passwordValidation.number
      ) {
        errors.password = "Password does not meet requirements";
        isValid = false;
      }
    }

    // Confirm Password validation
    if (!formData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
      isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
      isValid = false;
    }

    setFieldErrors(errors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setServerError("");
    setSuccess("");

    // Validate form
    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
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
          // Check if there's a specific field error from backend
          if (data.field) {
            setFieldErrors({
              ...fieldErrors,
              [data.field]: data.message,
            });
            toast.error(data.message);
          } else {
            setServerError(data.message || "Please check your input");
            toast.error(data.message || "Signup failed");
          }
        } else if (response.status === 409) {
          setFieldErrors({
            ...fieldErrors,
            email: data.message || "Email already in use",
          });
          toast.error(data.message || "Email already registered");
        } else if (response.status === 500) {
          setServerError("Server error. Please try again later.");
          toast.error("Server error. Please try again.");
        } else {
          setServerError(data.message || "Something went wrong");
          toast.error(data.message || "Signup failed");
        }
        return;
      }

      // Success handling
      setSuccess("Account created successfully! Redirecting to login...");
      toast.success("Account created successfully!");

      // Wait a moment to show success message before redirecting
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      // Network errors or other exceptions
      console.error("Signup error:", error);
      setServerError("Network error. Please check your connection.");
      toast.error("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    const requirementsMet =
      Object.values(passwordStrength).filter(Boolean).length;
    if (requirementsMet === 4) return "text-brand-live";
    if (requirementsMet >= 2) return "text-orange-deep";
    return "text-brand-danger";
  };

  const getPasswordStrengthAnimation = () => {
    const requirementsMet =
      Object.values(passwordStrength).filter(Boolean).length;
    if (requirementsMet === 4) return "";
    return "";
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
          <span className="eyebrow">Create account</span>
          <h1 className="mt-4 font-display text-[2.75rem] font-extrabold tracking-[-0.06em] leading-none text-ink">
            ImageLore
          </h1>
          <p className="mt-3 text-ink-70">
            One account for the studio and the tutor.
          </p>
        </div>

        {/* Signup Form */}
        <div
          className={`bg-white rounded-panel p-7 md:p-8 border border-ink-12 shadow-card transition-all duration-700 delay-200 transform ${
            mounted ? "scale-100" : "scale-95"
          }`}
        >
          <h2 className="text-2xl font-bold text-ink mb-6 text-center ">
            Sign Up
          </h2>

          {/* Server Error Message */}
          {serverError && (
            <div className="mb-6 p-4 bg-brand-danger/10 border border-brand-danger/30 rounded-soft animate-shake">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-brand-danger mr-2" />
                <p className="text-brand-danger text-sm">{serverError}</p>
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
            <div className="space-y-5">
              {/* Full Name Field */}
              <div className="transition-all duration-300 hover:transform hover:scale-[1.01]">
                <label
                  htmlFor="fullName"
                  className="block text-base font-medium text-ink-70 mb-2"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      fieldErrors.fullName ? "text-brand-danger" : "text-ink-70"
                    }`}
                  />
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`w-full bg-paper border text-base ${
                      fieldErrors.fullName
                        ? "border-brand-danger/50 focus:ring-brand-danger"
                        : "border-ink-12 focus:ring-orange-deep"
                    } rounded-soft pl-11 pr-4 py-3 text-ink placeholder-ink-50 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 hover:border-ink-12`}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                {fieldErrors.fullName && (
                  <p className="mt-2 text-sm text-brand-danger flex items-center animate-fade-in">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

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
                    placeholder="Create a password"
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

              {/* Confirm Password Field */}
              <div className="transition-all duration-300 hover:transform hover:scale-[1.01]">
                <label
                  htmlFor="confirmPassword"
                  className="block text-base font-medium text-ink-70 mb-2"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                      fieldErrors.confirmPassword
                        ? "text-brand-danger"
                        : "text-ink-70"
                    }`}
                  />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full bg-paper border text-base ${
                      fieldErrors.confirmPassword
                        ? "border-brand-danger/50 focus:ring-brand-danger"
                        : "border-ink-12 focus:ring-orange-deep"
                    } rounded-soft pl-11 pr-12 py-3 text-ink placeholder-ink-50 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 hover:border-ink-12`}
                    placeholder="Confirm your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-ink-60 hover:text-ink-70 transition-colors duration-300 hover:scale-110"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="mt-2 text-sm text-brand-danger flex items-center animate-fade-in">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {fieldErrors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start group cursor-pointer transition-all duration-300">
                <input
                  type="checkbox"
                  id="terms"
                  className="w-4 h-4 mt-1 bg-ink-08 border-ink-12 rounded text-orange-deep focus:ring-orange-deep focus:ring-2 transition-all duration-300 group-hover:border-ink"
                  required
                />
                <label
                  htmlFor="terms"
                  className="ml-2 text-sm text-ink-70 group-hover:text-ink-70 transition-colors duration-300"
                >
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="text-orange-deep hover:text-orange-deep transition-all duration-300 hover:scale-105"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy"
                    className="text-orange-deep hover:text-orange-deep transition-all duration-300 hover:scale-105"
                  >
                    Privacy Policy
                  </Link>
                </label>
              </div>

              {/* Signup Button */}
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
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />{" "}
                    Creating...
                  </>
                ) : (
                  <span className="">Create Account</span>
                )}
              </button>
            </div>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center transition-all duration-300">
            <p className="text-ink-70">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-orange-deep hover:text-orange-deep font-medium transition-all duration-300 hover:scale-105 inline-block"
              >
                Login
              </Link>
            </p>
          </div>
        </div>

        {/* Password Requirements */}
        <div
          className={`mt-6 bg-paper rounded-soft p-4 border border-ink-12 transition-all duration-700 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-ink-70 text-sm font-medium">
              Password Requirements:
            </p>
            <span
              className={`text-xs font-medium ${getPasswordStrengthColor()} ${getPasswordStrengthAnimation()}`}
            >
              {Object.values(passwordStrength).filter(Boolean).length}/4 met
            </span>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center text-sm transition-all duration-300 hover:transform hover:translate-x-1">
              {passwordStrength.length ? (
                <Check className="w-4 h-4 text-brand-live mr-2 animate-check-bounce" />
              ) : (
                <X className="w-4 h-4 text-brand-danger mr-2" />
              )}
              <span
                className={
                  passwordStrength.length ? "text-brand-live" : "text-ink-70"
                }
              >
                At least 8 characters
              </span>
            </li>
            <li className="flex items-center text-sm transition-all duration-300 hover:transform hover:translate-x-1">
              {passwordStrength.uppercase ? (
                <Check className="w-4 h-4 text-brand-live mr-2 animate-check-bounce" />
              ) : (
                <X className="w-4 h-4 text-brand-danger mr-2" />
              )}
              <span
                className={
                  passwordStrength.uppercase ? "text-brand-live" : "text-ink-70"
                }
              >
                One uppercase letter (A-Z)
              </span>
            </li>
            <li className="flex items-center text-sm transition-all duration-300 hover:transform hover:translate-x-1">
              {passwordStrength.lowercase ? (
                <Check className="w-4 h-4 text-brand-live mr-2 animate-check-bounce" />
              ) : (
                <X className="w-4 h-4 text-brand-danger mr-2" />
              )}
              <span
                className={
                  passwordStrength.lowercase ? "text-brand-live" : "text-ink-70"
                }
              >
                One lowercase letter (a-z)
              </span>
            </li>
            <li className="flex items-center text-sm transition-all duration-300 hover:transform hover:translate-x-1">
              {passwordStrength.number ? (
                <Check className="w-4 h-4 text-brand-live mr-2 animate-check-bounce" />
              ) : (
                <X className="w-4 h-4 text-brand-danger mr-2" />
              )}
              <span
                className={
                  passwordStrength.number ? "text-brand-live" : "text-ink-70"
                }
              >
                One number (0-9)
              </span>
            </li>
          </ul>
          <div className="mt-3 pt-3 border-t border-ink-12">
            <p className="text-ink-70 text-xs">
              Password must match all requirements to create account
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
