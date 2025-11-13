import { useState } from "react";
import { User, Lock, Eye, EyeOff, Loader2 } from "lucide-react"; // Added Lock here
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginForm = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Please fill in both username and password");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        username: formData.username.trim(),
        password: formData.password.trim(),
      });

      const { token, user } = response.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      if (onLoginSuccess) {
        onLoginSuccess();
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      const errorMessage =
        err.response?.data?.message || err.message || "Login failed. Please try again.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-100">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-gray-800">Start your Journey</h1>
            <p className="text-lg text-blue-600 font-medium">Sign In</p>
          </div>

          {error && (
            <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <form className="space-y-8 mt-12" onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Username Field */}
              <div className="relative">
                <input
                  name="username"
                  type="text"
                  placeholder="Username"
                  required
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pb-3 pt-2 bg-transparent border-0 border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none text-lg placeholder-gray-500 transition-colors"
                  autoComplete="username"
                />
                <User className="absolute right-0 top-2 h-6 w-6 text-blue-500" />
              </div>

              {/* Password Field */}
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pb-3 pt-2 bg-transparent border-0 border-b-2 border-gray-300 focus:border-blue-500 focus:outline-none text-lg placeholder-gray-500 transition-colors"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-2 text-gray-500 hover:text-blue-500 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="h-6 w-6" /> : <Eye className="h-6 w-6" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 px-6 rounded-full font-semibold text-white text-lg transition-all duration-300 ${
                isLoading
                  ? "bg-green-400 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              }`}
              aria-disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin h-5 w-5" />
                  Signing In...
                </div>
              ) : (
                "Log In"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Right Side - 3D Illustration */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-8">
        <div className="relative">
          {/* Main Device */}
          <div className="relative transform rotate-12 hover:rotate-6 transition-transform duration-500">
            <div className="w-64 h-80 bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl shadow-2xl border-8 border-white">
              <div className="p-6 h-full flex flex-col items-center justify-center space-y-4">
                {/* Profile Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <User className="h-8 w-8 text-white" />
                </div>

                {/* Buttons */}
                <div className="space-y-3 w-full">
                  <div className="h-4 bg-gradient-to-r from-teal-300 to-teal-400 rounded-full"></div>
                  <div className="h-4 bg-gradient-to-r from-teal-300 to-teal-400 rounded-full"></div>
                  <div className="h-4 bg-gradient-to-r from-teal-300 to-teal-400 rounded-full w-3/4"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Lock */}
          <div className="absolute -top-8 -left-8 transform -rotate-12 hover:rotate-0 transition-transform duration-500">
            <div className="w-20 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl shadow-xl flex items-center justify-center">
              <Lock className="h-10 w-10 text-white" />
            </div>
          </div>

          {/* Key */}
          <div className="absolute -bottom-4 -right-8 transform rotate-45 hover:rotate-12 transition-transform duration-500">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full shadow-xl flex items-center justify-center">
              <div className="w-8 h-2 bg-white rounded-full"></div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-1/4 -right-12 w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full shadow-lg animate-bounce"></div>
          <div className="absolute bottom-1/4 -left-12 w-6 h-6 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full shadow-lg animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
