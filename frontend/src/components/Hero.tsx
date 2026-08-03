import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      id="home"
      className="text-center py-24 bg-gray-100"
    >
      <h1 className="text-5xl font-bold">
        AI Powered Industrial Operations Platform
      </h1>

      <p className="mt-6 text-gray-600">
        Smart monitoring and management for
        Biogas & Bio-CNG Plants.
      </p>

      <Link
        to="/login"
        className="bg-green-600 text-white px-6 py-3 rounded-lg mt-8 inline-block"
      >
        Get Started
      </Link>
    </section>
  );
}