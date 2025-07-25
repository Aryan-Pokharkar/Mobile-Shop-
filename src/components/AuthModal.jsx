import { useState } from "react";
import { toast } from "react-toastify";
import { FaTimes } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF } from "react-icons/fa";

export default function AuthModal({ onClose, setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loginErrors, setLoginErrors] = useState({});
  const [signupErrors, setSignupErrors] = useState({});

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (user) => user.email === loginData.email.trim()
    );

    const errors = {};
    if (!foundUser) {
      errors.email = "User not found. Please sign up first.";
      setLoginErrors(errors);
      return;
    }
    if (foundUser.password !== loginData.password) {
      errors.password = "Invalid password.";
      setLoginErrors(errors);
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
    setUser(foundUser);
    toast.success(" Welcome back, ${foundUser.name");
    setLoginErrors({});
    onClose();
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const errors = {};

    if (users.find((user) => user.email === signupData.email.trim())) {
      errors.email = "Email already registered.";
    }

    if (!signupData.name || !signupData.email || !signupData.password || !signupData.confirmPassword) {
      errors.general = "Please fill all fields.";
    }

    if (signupData.password !== signupData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (Object.keys(errors).length > 0) {
      setSignupErrors(errors);
      return;
    }

    const newUser = {
      name: signupData.name.trim(),
      email: signupData.email.trim(),
      password: signupData.password,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    toast.success("✅ Signup successful! Please log in");
    setSignupErrors({});
    setSignupData({ name: "", email: "", password: "", confirmPassword: "" });

    // Prefill login data
    setLoginData({ email: newUser.email, password: newUser.password });
    setIsLogin(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-full max-w-md relative">
        <button
          className="absolute top-2 right-2 text-xl text-gray-600 hover:text-black"
          onClick={onClose}
        >
          <FaTimes />
        </button>

        <h2 className="text-2xl font-semibold mb-4 text-center">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {isLogin ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
              {loginErrors.email && (
                <p className="text-red-600 text-sm mt-1">{loginErrors.email}</p>
              )}
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                value={loginData.password}
                onChange={(e) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
              {loginErrors.password && (
                <p className="text-red-600 text-sm mt-1">{loginErrors.password}</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition duration-200"
            >
              Login
            </button>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                className="flex items-center justify-center gap-2 w-full border p-2 rounded hover:bg-gray-100 transition"
              >
                <FcGoogle className="text-xl" /> Continue with Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 w-full border p-2 rounded hover:bg-gray-100 transition"
              >
                <FaFacebookF className="text-xl text-blue-600" /> Continue with Facebook
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              value={signupData.name}
              onChange={(e) =>
                setSignupData({ ...signupData, name: e.target.value })
              }
              className="w-full border p-2 rounded"
            />
            <div>
              <input
                type="email"
                placeholder="Email"
                value={signupData.email}
                onChange={(e) =>
                  setSignupData({ ...signupData, email: e.target.value })
                }
                className="w-full border p-2 rounded"
              />
              {signupErrors.email && (
                <p className="text-red-600 text-sm mt-1">{signupErrors.email}</p>
              )}
            </div>
            <input
              type="password"
              placeholder="Password"
              value={signupData.password}
              onChange={(e) =>
                setSignupData({ ...signupData, password: e.target.value })
              }
              className="w-full border p-2 rounded"
            />
            <div>
              <input
                type="password"
                placeholder="Confirm Password"
                value={signupData.confirmPassword}
                onChange={(e) =>
                  setSignupData({
                    ...signupData,
                    confirmPassword: e.target.value,
                  })
                }
                className="w-full border p-2 rounded"
              />
              {signupErrors.confirmPassword && (
                <p className="text-red-600 text-sm mt-1">
                  {signupErrors.confirmPassword}
                </p>
              )}
            </div>
            {signupErrors.general && (
              <p className="text-red-600 text-sm">{signupErrors.general}</p>
            )}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition duration-200"
            >
              Sign Up
            </button>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                className="flex items-center justify-center gap-2 w-full border p-2 rounded hover:bg-gray-100 transition"
              >
                <FcGoogle className="text-xl" /> Sign up with Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 w-full border p-2 rounded hover:bg-gray-100 transition"
              >
                <FaFacebookF className="text-xl text-blue-600" /> Sign up with Facebook
              </button>
            </div>
          </form>
        )}

        <p className="text-center mt-4 text-sm">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <button
                onClick={() => {
                  setIsLogin(false);
                  setLoginErrors({});
                }}
                className="text-blue-600 underline"
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => {
                  setIsLogin(true);
                  setSignupErrors({});
                }}
                className="text-blue-600 underline"
              >
                Login
              </button>
            </>
          )}
        </p>
        <div className="text-center mt-2">
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-sm underline"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}