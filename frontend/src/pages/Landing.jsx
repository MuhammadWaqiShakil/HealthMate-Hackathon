import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-blue-50 to-white">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        HealthMate 🩺
      </h1>
      <p className="text-lg text-gray-600 mb-6 max-w-lg">
        Your smart health companion — upload medical reports, get AI summaries in English and Roman Urdu, and track your vitals easily.
      </p>
      <div className="space-x-4">
        <Link to="/signup" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Get Started
        </Link>
        <Link to="/signin" className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
          Sign In
        </Link>
      </div>
    </div>
  );
}
