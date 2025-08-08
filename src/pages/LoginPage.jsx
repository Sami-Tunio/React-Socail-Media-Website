// src/pages/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";
import img1 from "../assets/sami.jpg";

const LoginPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const validate = () => {
    let newErrors = {};
    if (name.trim().length < 3)
      newErrors.name = "Name must be at least 3 characters!";
    if (!email.includes("@")) newErrors.email = "Valid email required!";
    if (password.length < 6)
      newErrors.password = "Password must be 6+ characters!";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (validate()) {
      const user = {
        name,
        email,
        avatar: img1,
      };
      localStorage.setItem("user", JSON.stringify(user));
      dispatch(login(user));
      setTimeout(() => navigate("/"), 500);
    }
  };

  const handleGuestLogin = () => {
    const fakeUser = {
      name: "Guest User",
      email: "guest@example.com",
      avatar: img1,
    };
    localStorage.setItem("user", JSON.stringify(fakeUser));
    dispatch(login(fakeUser));
    setTimeout(() => navigate("/"), 500);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-3 ">
      <div className="bg-white bg-opacity-30 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 border border-white/40  ">
        <h2 className="text-3xl font-bold mb-6 text-center text-cyan-800 drop-shadow-md">
          Welcome{" "}
        </h2>
        <form onSubmit={handleLogin} className="">
          <TextField
            label="Full Name"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            className="bg-white rounded-lg m-4"
          />
          <TextField
            label="Email"
            fullWidth
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            className="bg-white rounded-lg "
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={!!errors.password}
            helperText={errors.password}
            className="bg-white rounded-lg"
          />
          <Button
            type="submit"
            variant="contained"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-2 rounded-lg shadow-md hover:opacity-90 transition duration-300 active:scale-95"
          >
            Login
          </Button>
        </form>
        <div className="text-center my-4 text-white font-medium">or</div>
        <Button
          onClick={handleGuestLogin}
          variant="contained"
          className="w-full bg-gray-700 text-white font-semibold py-2 rounded-lg shadow-md hover:bg-gray-800 transition duration-300 active:scale-95"
        >
          Login as Guest
        </Button>
      </div>
    </div>
  );
};

export default LoginPage;
