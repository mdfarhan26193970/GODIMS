import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../axios";
import { GoogleLogin } from "@react-oauth/google";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";
// const API = "http://localhost:5000"; --- IGNORE ---

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);

  const [step, setStep] = useState("email"); // email | otp
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 📩 Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("/api/auth/send-otp", { email });
      setStep("otp");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "/api/auth/verify-otp",
        { email, otp }
      );

      // 🔥 Update global user state
      setUser(res.data.user);

      const role = res.data.user.role;

      if (role === "ADMIN") {
        navigate("/dashboard");
      } else {
        navigate("/profile");
      }

    } catch (err) {
      setError(err.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  // 🔐 Google Login
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await axios.post(
        "/api/auth/google",
        { token: credentialResponse.credential }
      );

      // 🔥 Update global user state
      setUser(res.data.user);

      const role = res.data.user.role;

      if (role === "ADMIN") {
        navigate("/dashboard");
      } else {
        navigate("/profile");
      }

    } catch (err) {
      setError("Google login failed");
      console.log("Error: ",err);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8">

        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Login with OTP
        </h2>

        {error && (
          <div className="bg-red-500/20 text-red-400 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {/* EMAIL STEP */}
        {step === "email" && (
          <form onSubmit={handleSendOtp} className="space-y-5">

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="you@example.com"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all py-2 rounded-lg text-white font-semibold"
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </form>
        )}

        {/* OTP STEP */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-5">

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Enter OTP
              </label>
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-slate-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="6-digit OTP"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 transition-all py-2 rounded-lg text-white font-semibold"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              type="button"
              onClick={() => setStep("email")}
              className="w-full text-sm text-slate-400 hover:underline"
            >
              Change Email
            </button>
          </form>
        )}

        <div className="mt-6 text-xs text-slate-400 text-center leading-relaxed">
          By logging in, you acknowledge that you have read, understood, and
          agree to be bound by our{" "}
          <Link
            to="/termsOfService"
            className="text-blue-500 hover:underline font-medium"
          >
            Terms & Conditions
          </Link>.
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-slate-600"></div>
          <span className="px-3 text-slate-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-slate-600"></div>
        </div>

        <div className="flex flex-col items-center w-full max-w-xl mx-auto">

          {/* Glowing Wrapper */}
          <div className="relative group w-full flex justify-center">
            {/* Subtle animated glow behind the button */}
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => setError("Google login failed")}
                  theme="filled_black"
                  shape="pill"
                  size="large"
                  text="continue_with"
                  width="100%" // Uncomment if you want it to stretch the full width
                /> 
          </div>
      </div>

      </div>
    </div>
  );
}