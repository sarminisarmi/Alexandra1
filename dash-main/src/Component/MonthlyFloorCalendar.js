import React, { useState, useEffect } from "react";
import axios from "axios";

function BookingCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const floors = ["Ground Floor", "First Floor", "Second Floor"];

  // Fetch bookings from backend
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/bookings");
        setBookings(response.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const generateCalendarData = (floor) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const calendar = [];
    let day = 1;

    for (let i = 0; i < firstDay; i++) calendar.push({ day: null, status: "empty" });

    for (let i = firstDay; i < 42; i++) {
      if (day > daysInMonth) {
        calendar.push({ day: null, status: "empty" });
      } else {
        const date = new Date(year, month, day);
        const floorBookings = bookings.filter(
          (b) =>
            b.stay.floor === floor &&
            new Date(b.stay.from) <= date &&
            new Date(b.stay.to) >= date
        );

        calendar.push({
          day,
          status: floorBookings.length > 0 ? "booked" : "available",
          bookings: floorBookings,
        });
        day++;
      }
    }

    return calendar;
  };

  const prevMonth = () => setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));

  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  const renderFloorCalendar = (floor) => {
    const calendarData = generateCalendarData(floor);
    return (
      <div className="bg-white p-4 rounded shadow mb-8">
        <h3 className="text-xl font-bold mb-4">{floor}</h3>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek.map((d) => (
            <div key={d} className="text-center font-semibold p-2 bg-gray-100">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {calendarData.map((cell, idx) => (
            <div
              key={idx}
              className={`p-2 border text-center h-12 flex items-center justify-center
                ${cell.status === "empty" ? "bg-gray-100" : ""}
                ${cell.status === "booked" ? "bg-red-400 text-white font-bold" : ""}
                ${cell.status === "available" ? "bg-green-100" : ""}
              `}
              title={cell.bookings?.length ? `Booked by: ${cell.bookings.map(b => b.guest.name).join(", ")}` : ""}
            >
              {cell.day}
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (loading) return <div className="p-6">Loading calendar...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Booking Calendar</h2>
        <div className="flex items-center space-x-4">
          <button onClick={prevMonth} className="p-2 bg-gray-200 rounded hover:bg-gray-300">&lt; Prev</button>
          <span className="text-xl font-semibold">{monthName} {year}</span>
          <button onClick={nextMonth} className="p-2 bg-gray-200 rounded hover:bg-gray-300">Next &gt;</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {floors.map((floor) => renderFloorCalendar(floor))}
      </div>

      <div className="mt-6 flex space-x-6">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-100 border mr-2"></div><span>Available</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-400 border mr-2"></div><span>Booked</span>
        </div>
      </div>
    </div>
  );
}

export default BookingCalendar;
