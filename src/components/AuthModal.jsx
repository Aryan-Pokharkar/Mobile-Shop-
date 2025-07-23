import { useState } from "react";
import { toast } from "react-toastify";
import { FaTimes } from "react-icons/fa";

export default function AuthModal({ onClose, setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      (user) => user.email === loginData.email.trim()
    );

    if (!foundUser) {
      toast.error("❌ User not found");
      return;
    }
    if (foundUser.password !== loginData.password) {
      toast.error("❌ Invalid password");
      return;
    }
    localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
    setUser(foundUser);
    toast.success(`🎉 Welcome back, ${foundUser.name}`);
    onClose();
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = users.find(
      (user) => user.email === signupData.email.trim()
    );

    if (userExists) {
      toast.error("❌ Email already registered");
      return;
    }
    if (
      !signupData.name ||
      !signupData.email ||
      !signupData.password ||
      !signupData.confirmPassword
    ) {
      toast.error("⚠️ Please fill all fields");
      return;
    }
    if (signupData.password !== signupData.confirmPassword) {
      toast.error("❌ Passwords do not match");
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
    setIsLogin(true);
    setSignupData({ name: "", email: "", password: "", confirmPassword: "" });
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
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              value={signupData.name}
              onChange={(e) => setSignupData({ ...signupData, name: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              value={signupData.email}
              onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={signupData.password}
              onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
              className="w-full border p-2 rounded"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={signupData.confirmPassword}
              onChange={(e) =>
                setSignupData({ ...signupData, confirmPassword: e.target.value })
              }
              className="w-full border p-2 rounded"
            />
            <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">
              Sign Up
            </button>
          </form>
        )}

        <p className="text-center mt-4 text-sm">
          {isLogin ? (
            <>Don't have an account? <button onClick={() => setIsLogin(false)} className="text-blue-600 underline">Sign Up</button></>
          ) : (
            <>Already have an account? <button onClick={() => setIsLogin(true)} className="text-blue-600 underline">Login</button></>
          )}
        </p>
        <div className="text-center mt-2">
          <button onClick={onClose} className="text-gray-500 hover:text-black text-sm underline">Back to Home</button>
        </div>
      </div>
    </div>
  );
}
