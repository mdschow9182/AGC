import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-5 shadow bg-white">
      <h1 className="text-2xl font-bold text-green-700">
        AGC
      </h1>

      <div className="space-x-6">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>

        <Link
          to="/login"
          className="bg-green-600 text-white px-5 py-2 rounded-lg"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}