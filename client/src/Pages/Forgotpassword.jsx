import React, { useState } from "react";
import {
  Mail,
  ArrowLeft,
  Sparkles,
  Send,
  Key,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const navigate = useNavigate();

  // Step states: 'email' -> 'otp' -> 'password' -> 'success'
  const [step, setStep] = useState("email");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(0);

  // Step 1: Send OTP to email
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStep("otp");
        startTimer();
      } else {
        setError(data.message || "Failed to send OTP. Please try again.");
      }
    } catch (err) {
      console.error("Send OTP error:", err);
      setError("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const otpCode = otp.join("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, otp: otpCode }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setStep("password");
      } else {
        setError(data.message || "Invalid OTP. Please try again.");
      }
    } catch (err) {
      console.error("Verify OTP error:", err);
      setError("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3: Reset Password
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");

    // Validation
    if (newPassword.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            otp: otp.join(""),
            newPassword,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setStep("success");
        // Redirect to login after 3 seconds
        setTimeout(() => {
          navigate("/login");
        }, 3000);
        toast.success(
          "Password reset successful!\nPlease welcome back to login 😊.",
        );
      } else {
        setError(data.message || "Failed to reset password. Please try again.");
      }
    } catch (err) {
      console.error("Reset password error:", err);
      setError("An error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  // Resend OTP
  const handleResendOTP = async () => {
    if (timer > 0) return;

    setError("");
    setIsLoading(true);
    setOtp(["", "", "", "", "", ""]);

    try {
      const response = await fetch("http://localhost:5000/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        startTimer();
      }
    } catch (err) {
      console.error("Resend OTP error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Timer for resend OTP
  const startTimer = () => {
    setTimer(60);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle OTP input change
  const handleOTPChange = (index, value) => {
    if (value.length > 1) value = value.slice(0, 1);
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  // Handle OTP paste
  const handleOTPPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = pastedData.split("").concat(Array(6).fill("")).slice(0, 6);
    setOtp(newOtp);

    // Focus last filled input
    const lastIndex = Math.min(pastedData.length - 1, 5);
    document.getElementById(`otp-${lastIndex}`)?.focus();
  };

  // Handle backspace
  const handleOTPKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  return (
    <div className="page relative">
      {/* Background Ambience */}

      <div className="shell flex min-h-[calc(100dvh-72px)] items-center justify-center py-10">
        <div className="auth-card">
          {/* Back to Login Link */}
          <Link
            to="/login"
            className="inline-flex items-center text-ink-60 hover:text-orange-deep transition-colors duration-300 mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to Login
          </Link>

          {/* Main Card */}
          <div className="bg-white rounded-soft border border-ink-12 shadow-card overflow-hidden">
            {/* STEP 1: Email Input */}
            {step === "email" && (
              <>
                <div className="p-6 pb-5 border-b border-ink-08">
                  <div className="flex justify-center mb-4">
                    <div className="bg-brand-yellow w-12 h-12 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-ink" />
                    </div>
                  </div>
                  <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink mb-1">
                    Forgot Password?
                  </h1>
                  <p className="text-ink-70 text-center text-sm">
                    Enter your email to receive a verification code
                  </p>
                </div>

                <form onSubmit={handleSendOTP} className="p-6">
                  <div className="mb-6">
                    <label className="flex items-center text-sm font-semibold text-orange-deep mb-3">
                      <Mail className="w-4 h-4 mr-2" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@example.com"
                      required
                      className="w-full bg-paper border border-ink-12 rounded-soft px-4 py-3 text-ink placeholder-ink-50 focus:outline-none focus:border-ink focus:ring-2 focus:ring-orange-deep transition-all duration-300"
                    />
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-brand-danger/10 border border-brand-danger/30 rounded-soft">
                      <p className="text-brand-danger text-sm">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary w-full"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-ink-08 border-t-white rounded-full animate-spin mr-2" />
                        Sending Code...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Send Verification Code
                      </>
                    )}
                  </button>
                </form>
              </>
            )}

            {/* STEP 2: OTP Verification */}
            {step === "otp" && (
              <>
                <div className="p-6 pb-5 border-b border-ink-08">
                  <div className="flex justify-center mb-4">
                    <div className="bg-brand-yellow w-12 h-12 rounded-full flex items-center justify-center">
                      <Key className="w-6 h-6 text-ink" />
                    </div>
                  </div>
                  <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink mb-1">
                    Enter Verification Code
                  </h1>
                  <p className="text-ink-70 text-center text-sm">
                    We've sent a 6-digit code to
                    <br />
                    <span className="text-orange-deep font-semibold">
                      {email}
                    </span>
                  </p>
                </div>

                <form onSubmit={handleVerifyOTP} className="p-6">
                  <div className="mb-6">
                    <label className="block text-sm font-semibold text-brand-violet mb-4 text-center">
                      Enter 6-Digit Code
                    </label>
                    <div className="flex justify-center gap-2 mb-4">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          id={`otp-${index}`}
                          type="text"
                          maxLength="1"
                          value={digit}
                          onChange={(e) =>
                            handleOTPChange(index, e.target.value)
                          }
                          onKeyDown={(e) => handleOTPKeyDown(index, e)}
                          onPaste={index === 0 ? handleOTPPaste : undefined}
                          className="w-11 h-12 text-center text-xl font-bold bg-paper border border-ink-12 rounded-soft text-ink focus:outline-none focus:border-ink-12 focus:ring-2 focus:ring-brand-violet transition-all duration-300"
                        />
                      ))}
                    </div>
                    <div className="text-center">
                      {timer > 0 ? (
                        <p className="text-ink-70 text-sm">
                          Resend code in{" "}
                          <span className="text-orange-deep font-semibold">
                            {timer}s
                          </span>
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={handleResendOTP}
                          disabled={isLoading}
                          className="text-orange-deep hover:text-orange-deep text-sm font-semibold transition-colors duration-300"
                        >
                          Resend Code
                        </button>
                      )}
                    </div>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-brand-danger/10 border border-brand-danger/30 rounded-soft">
                      <p className="text-brand-danger text-sm">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading || otp.some((d) => !d)}
                    className="btn btn-primary w-full"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-ink-08 border-t-white rounded-full animate-spin mr-2" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <Key className="w-5 h-5 mr-2" />
                        Verify Code
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep("email")}
                    className="w-full mt-3 text-ink-60 hover:text-orange-deep text-sm transition-colors duration-300"
                  >
                    Change email address
                  </button>
                </form>
              </>
            )}

            {/* STEP 3: New Password */}
            {step === "password" && (
              <>
                <div className="p-6 pb-5 border-b border-ink-08">
                  <div className="flex justify-center mb-4">
                    <div className="bg-brand-yellow w-12 h-12 rounded-full flex items-center justify-center">
                      <Lock className="w-6 h-6 text-ink" />
                    </div>
                  </div>
                  <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink mb-1">
                    Create New Password
                  </h1>
                  <p className="text-ink-70 text-center text-sm">
                    Choose a strong password for your account
                  </p>
                </div>

                <form onSubmit={handleResetPassword} className="p-6">
                  <div className="mb-6">
                    <label className="flex items-center text-sm font-semibold text-brand-live mb-3">
                      <Lock className="w-4 h-4 mr-2" />
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        required
                        className="w-full bg-paper border border-brand-live/30 rounded-soft px-4 py-3 pr-12 text-ink placeholder-ink-50 focus:outline-none focus:border-brand-live focus:ring-2 focus:ring-brand-live transition-all duration-300"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-60 hover:text-ink transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="flex items-center text-sm font-semibold text-brand-live mb-3">
                      <Lock className="w-4 h-4 mr-2" />
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                        required
                        className="w-full bg-paper border border-brand-live/30 rounded-soft px-4 py-3 pr-12 text-ink placeholder-ink-50 focus:outline-none focus:border-brand-live focus:ring-2 focus:ring-brand-live transition-all duration-300"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-60 hover:text-ink transition-colors"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-5 h-5" />
                        ) : (
                          <Eye className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {error && (
                    <div className="mb-4 p-3 bg-brand-danger/10 border border-brand-danger/30 rounded-soft">
                      <p className="text-brand-danger text-sm">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary w-full"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-ink-08 border-t-white rounded-full animate-spin mr-2" />
                        Resetting Password...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Reset Password
                      </>
                    )}
                  </button>
                </form>
              </>
            )}

            {/* STEP 4: Success */}
            {step === "success" && (
              <div className="p-6 text-center">
                <div className="flex justify-center mb-6">
                  <div className="bg-paper w-16 h-16 rounded-full flex items-center justify-center shadow-soft animate-bounce">
                    <CheckCircle className="w-10 h-10 text-ink-70" />
                  </div>
                </div>
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink mb-2">
                  Password Reset Successful!
                </h2>
                <p className="text-ink-70 mb-6">
                  Your password has been updated successfully.
                </p>
                <div className="bg-paper rounded-soft p-4 mb-6 border border-ink-08">
                  <p className="text-ink-70 text-sm leading-relaxed">
                    <Sparkles className="w-4 h-4 inline mr-1 text-orange-deep" />
                    Redirecting you to login page...
                  </p>
                </div>
                <Link to="/login" className="btn btn-primary w-full">
                  Go to Login
                </Link>
              </div>
            )}
          </div>

          {/* Help Text */}
          <div className="mt-5 text-center">
            <p className="text-ink-70 text-sm">
              Need help? Contact our{" "}
              <a
                href="mailto:support@imagelore.com"
                className="text-orange-deep hover:text-orange-deep transition-colors duration-300"
              >
                support team
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
