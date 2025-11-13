"use client";

import { useState, useEffect } from "react";
import { LayoutDashboard, FileText, Menu, X, Plus } from "lucide-react";
import apiClient from "../utils/apiClient";

const Sidebar = ({ activeView, setActiveView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const response = await apiClient.get("/navigation/menu");
        const transformedItems = response.data.map((item) => ({
          title: item.name,
          icon: getIconComponent(item.icon),
          action: () => setActiveView(item.view),
          isActive: activeView === item.view,
          highlight: item.highlight,
          permission: item.permission,
        }));
        setMenuItems(transformedItems);
      } catch (err) {
        console.error("Error fetching menu items:", err);
        setError("Failed to load navigation");
        setMenuItems(getDefaultMenuItems());
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, [activeView]);

  const getIconComponent = (iconName) => {
    const icons = {
      dashboard: <LayoutDashboard size={18} />,
      bookings: <FileText size={18} />,
      add: <Plus size={18} />,
    };
    return icons[iconName] || <FileText size={18} />;
  };

  const getDefaultMenuItems = () => [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={18} />,
      action: () => setActiveView("dashboard"),
      isActive: activeView === "dashboard",
    },
    {
      title: "Booking Details",
      icon: <FileText size={18} />,
      action: () => setActiveView("booking-details"),
      isActive: activeView === "booking-details",
    },
    {
      title: "Add new Bookings",
      icon: <Plus size={18} />,
      action: () => setActiveView("add-booking"),
      isActive: activeView === "add-booking",
      highlight: true,
    },
  ];

  const filteredMenuItems = menuItems.filter((item) => {
    if (!item.permission) return true;
    const userPermissions =
      JSON.parse(localStorage.getItem("userPermissions")) || [];
    return userPermissions.includes(item.permission);
  });

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-blue-600 text-white shadow-md hover:bg-blue-700 transition"
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`h-screen fixed top-0 left-0 z-40 transition-all duration-300 bg-slate-50
          ${isSidebarOpen ? "w-64" : "w-20"}
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          shadow-lg`}
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-2">
          
            
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="hidden md:inline p-1 rounded hover:bg-gray-200 transition"
            title={isSidebarOpen ? "Collapse" : "Expand"}
          >
            {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto py-4">
          {loading ? (
            <div className="flex justify-center p-4">
              <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : error ? (
            <div className="p-4 text-red-500 text-sm">{error}</div>
          ) : (
            filteredMenuItems.map((item) => (
              <div key={item.title} className="mb-2 px-4 group relative">
                <button
                  onClick={item.action}
                  className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-all
                    ${item.isActive
                      ? "text-white bg-blue-600 shadow-md"
                      : item.highlight
                      ? "text-white bg-teal-500 hover:bg-teal-600"
                      : "text-slate-700 hover:bg-slate-100"}`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {isSidebarOpen && <span>{item.title}</span>}
                </button>
                {/* Tooltip for collapsed */}
                {!isSidebarOpen && (
                  <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                    {item.title}
                  </span>
                )}
              </div>
            ))
          )}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
