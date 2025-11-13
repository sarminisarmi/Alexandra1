import { useState, useEffect } from "react";
import Sidebar from "./SideBar";
import Header from "./Header";
import AddBookingForm from "./Add-Bookings";
import BookingTable from "./Booking-table";
import MonthlyFloorCalendar from "./MonthlyFloorCalendar";
import apiClient from "../utils/apiClient";

const Dashboard = ({ onLogout }) => {
  const [activeView, setActiveView] = useState("dashboard");
  const [dashboardStats, setDashboardStats] = useState(null);
  const [monthlyFloorData, setMonthlyFloorData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchDashboardStats() {
    try {
      setLoading(true);
      const res = await apiClient.get("/dashboard/stats");
      setDashboardStats(res.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load dashboard stats");
      setDashboardStats(null);
    } finally {
      setLoading(false);
    }
  }

  async function fetchMonthlyFloorData(year, month) {
    try {
      setLoading(true);
      const res = await apiClient.get(`/api/bookings/monthly-floor-summary?year=${year}&month=${month}`);
      setMonthlyFloorData(res.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load monthly floor data");
      setMonthlyFloorData(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (activeView === "dashboard") {
      fetchDashboardStats();
    } else if (activeView === "monthly-floor") {
      fetchMonthlyFloorData(2025, 8); 
    }
  }, [activeView]);

  function DashboardSummary({ stats }) {
    if (!stats) return null;
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-700">Total Bookings</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">{stats.totalBookings}</p>
        </div>
        {/* <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-700">Active Bookings</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.activeBookings}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-700">Pending Payments</h3>
          <p className="text-3xl font-bold text-orange-600 mt-2">{stats.pendingPayments}</p>
        </div> */}
      </div>
    );
  }

  const renderContent = () => {
    if (loading) {
      return (
        <div className="p-6 flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="p-6">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            Error: {error}
          </div>
          <button
            onClick={() => {
              setError(null);
              if (activeView === "dashboard") fetchDashboardStats();
              else if (activeView === "monthly-floor") fetchMonthlyFloorData(2025, 8);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      );
    }

    switch (activeView) {
      case "dashboard":
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Dashboard Overview</h1>
            <DashboardSummary stats={dashboardStats} />
            {/* MonthlyFloorCalendar-ஐ நேரடியாக காட்சியிடலாம் */}
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <MonthlyFloorCalendar data={monthlyFloorData} />
            </div>
          </div>
        );

      case "add-booking":
        return <AddBookingForm onBookingCreated={() => setActiveView("booking-details")} />;

      case "booking-details":
        return <BookingTable />;

      case "monthly-floor":
        return (
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Monthly Floor Booking Calendar</h1>
            <MonthlyFloorCalendar data={monthlyFloorData} />
          </div>
        );

      default:
        return <AddBookingForm onBookingCreated={() => setActiveView("booking-details")} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col ml-64">
        <Header onLogout={onLogout} />
        <main className="flex-1 overflow-y-auto">{renderContent()}</main>
      </div>
    </div>
  );
};

export default Dashboard;
