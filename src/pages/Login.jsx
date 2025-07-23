import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  getUsers,
  setLoggedInUser,
} from "../utils/authUtils";

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = getUsers();
    const foundUser = users.find((u) => u.email === email);

    if (!foundUser) return toast.error("❌ User not found");
    if (foundUser.password !== password)
      return toast.error("❌ Invalid password");

    setLoggedInUser(foundUser);
    onLoginSuccess?.(foundUser);
    toast.success(`✅ Welcome ${foundUser.name}`);
    navigate("/");
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
}
