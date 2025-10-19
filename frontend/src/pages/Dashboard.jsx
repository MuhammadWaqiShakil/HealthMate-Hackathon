import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/apiClient";

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("hm_token");
    if (!token) {
      nav("/signin");
      return;
    }

    // Fetch user reports
    api
      .get("/reports/list")
      .then((res) => setReports(res.data))
      .catch((err) => console.error("Error loading reports:", err));
  }, [nav]);

  const logout = () => {
    localStorage.removeItem("hm_token");
    nav("/signin");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-700">HealthMate Dashboard</h1>
        <div className="space-x-3">
          <Link
            to="/upload"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Upload Report
          </Link>
          <button
            onClick={logout}
            className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50"
          >
            Logout
          </button>
        </div>
      </header>

      <section>
        <h2 className="text-lg font-semibold mb-3">Your Reports</h2>
        {reports.length === 0 ? (
          <p className="text-gray-500">No reports uploaded yet.</p>
        ) : (
          <ul className="space-y-3">
            {reports.map((r) => (
              <li
                key={r._id}
                className="bg-white shadow p-4 rounded-lg border hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-gray-700">
                      {r.originalName || "Untitled Report"}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Uploaded: {new Date(r.uploadedAt).toLocaleString()}
                    </p>
                    {r.aiInsight && (
                      <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                        {r.aiInsight.englishSummary}
                      </p>
                    )}
                  </div>
                  <Link
                    to={`/reports/${r._id}`}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    View →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
