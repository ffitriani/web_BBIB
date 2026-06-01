import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    // LOGIN ADMIN
    if (
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem(
        "role",
        "admin"
      );

      navigate("/dashboard");

      return;
    }

    // LOGIN OPERATOR
    if (
      username === "operator" &&
      password === "operator123"
    ) {

      localStorage.setItem(
        "role",
        "operator"
      );

      navigate(
        "/operator/dashboard"
      );

      return;
    }

    alert("Username atau password salah");
  };

  return (

    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-xl w-[350px]"
      >

        <h1 className="text-2xl font-bold mb-6 text-center">
          Login
        </h1>

        {/* USERNAME */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
          className="w-full border p-3 rounded-xl mb-4"
          required
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="w-full border p-3 rounded-xl mb-4"
          required
        />

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl"
        >
          Login
        </button>

      </form>

    </div>
  );
}