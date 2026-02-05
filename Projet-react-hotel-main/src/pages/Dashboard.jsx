import { useState } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import CommentSection from "../components/CommentSection";

const stats = [
  { id: 1, title: "Total Bookings", value: 12 },
  { id: 2, title: "Active Listings", value: 5 },
  { id: 3, title: "Revenue", value: "8,500 DH" },
];

const bookings = [
  { id: 1, logement: "Modern Apartment", date: "2026-01-10", status: "Confirmed" },
  { id: 2, logement: "Luxury Studio", date: "2026-01-15", status: "Pending" },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-100">
      <DashboardNavbar />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

          <div className="flex gap-4 flex-wrap">
            {stats.map((item) => (
              <div
                key={item.id}
                className="w-48 h-48 rounded-full bg-white shadow-lg flex flex-col items-center justify-center
                transition-all duration-500 hover:translate-x-3 hover:-translate-y-2 hover:bg-sky-100"
              >
                <p className="text-gray-500">{item.title}</p>
                <p className="text-2xl font-bold animate-pulse">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-xl font-semibold mb-4">My Bookings</h3>

          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Logement</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b hover:bg-slate-50">
                  <td className="p-2">{b.logement}</td>
                  <td className="text-center">{b.date}</td>
                  <td className="text-center text-sky-600">{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <CommentSection />
        </div>
      </div>
    </div>
  );
}
