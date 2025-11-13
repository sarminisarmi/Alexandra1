import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2 } from "lucide-react";

export default function BookingTable() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editData, setEditData] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bookings");
      setBookings(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch bookings");
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/bookings/${id}`);
      setBookings(bookings.filter((b) => b._id !== id));
    } catch (err) {
      alert("Failed to delete booking");
    }
  };

  const handleEdit = (booking) => {
    setEditData({ ...booking });
    setShowModal(true);
  };

  const handleChange = (section, field, value) => {
    setEditData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSave = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${editData._id}`,
        editData
      );
      setShowModal(false);
      fetchBookings();
    } catch (err) {
      alert("Failed to update booking");
    }
  };

  if (loading) return <p>Loading bookings...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-4">All Bookings</h2>

      {/* Table */}
      <div className="overflow-x-auto max-w-full">
        <div className="max-h-[70vh] overflow-y-auto border border-gray-300 rounded">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 sticky top-0 z-10">
              <tr>
                <th className="border px-3 py-2">Name</th>
                <th className="border px-3 py-2">Address</th>
                <th className="border px-3 py-2">Phone</th>
                <th className="border px-3 py-2">Email</th>
                <th className="border px-3 py-2">Guest Type</th>
                <th className="border px-3 py-2">Country/Place</th>
                <th className="border px-3 py-2">Introduced</th>
                <th className="border px-3 py-2">Introduced By</th>
                <th className="border px-3 py-2">From</th>
                <th className="border px-3 py-2">To</th>
                <th className="border px-3 py-2">Days</th>
                <th className="border px-3 py-2">Season</th>
                <th className="border px-3 py-2">Apartment</th>
                <th className="border px-3 py-2">Floor</th>
                <th className="border px-3 py-2">Unit</th>
                <th className="border px-3 py-2">Booking Status</th>
                <th className="border px-3 py-2">Tier</th>
                <th className="border px-3 py-2">Base Daily</th>
                <th className="border px-3 py-2">Season Label</th>
                <th className="border px-3 py-2">Season Multiplier</th>
                <th className="border px-3 py-2">Subtotal</th>
                <th className="border px-3 py-2">Discount</th>
                <th className="border px-3 py-2">Discount Type</th>
                <th className="border px-3 py-2">Tax</th>
                <th className="border px-3 py-2">Grand Total</th>
                <th className="border px-3 py-2">Payment Type</th>
                <th className="border px-3 py-2">Amount Paid</th>
                <th className="border px-3 py-2">Payment Status</th>
                <th className="border px-3 py-2">Balance</th>
                <th className="border px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan="31" className="text-center p-4">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b._id} className="even:bg-gray-50">
                    <td className="border px-3 py-2">{b.guest?.name || "-"}</td>
                    <td className="border px-3 py-2">{b.guest?.address || "-"}</td>
                    <td className="border px-3 py-2">{b.guest?.phone || "-"}</td>
                    <td className="border px-3 py-2">{b.guest?.email || "-"}</td>
                    <td className="border px-3 py-2">{b.guest?.guestType || "-"}</td>
                    <td className="border px-3 py-2">{b.guest?.placeOrCountry || "-"}</td>
                    <td className="border px-3 py-2">{b.guest?.introduced || "-"}</td>
                    <td className="border px-3 py-2">{b.guest?.introducedBy || "-"}</td>
                    <td className="border px-3 py-2">
                      {b.stay?.from ? new Date(b.stay.from).toLocaleDateString() : "-"}
                    </td>
                    <td className="border px-3 py-2">
                      {b.stay?.to ? new Date(b.stay.to).toLocaleDateString() : "-"}
                    </td>
                    <td className="border px-3 py-2">{b.stay?.days || "-"}</td>
                    <td className="border px-3 py-2">{b.stay?.season || "-"}</td>
                    <td className="border px-3 py-2">{b.stay?.apartment || "-"}</td>
                    <td className="border px-3 py-2">{b.stay?.floor || "-"}</td>
                    <td className="border px-3 py-2">{b.stay?.unit || "-"}</td>
                    <td className="border px-3 py-2">{b.stay?.bookingStatus || "Pending"}</td>
                    <td className="border px-3 py-2">{b.pricing?.tierLabel || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.baseDaily || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.seasonLabel || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.seasonMultiplier || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.subtotal || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.discount || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.discountType || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.tax || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.grandTotal || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.paymentType || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.amountPaid || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.paymentStatus || "-"}</td>
                    <td className="border px-3 py-2">{b.pricing?.balance || "-"}</td>
                    <td className="border px-3 py-2 flex gap-1 justify-center">
                      <button
                        className="bg-blue-500 text-white p-1 rounded"
                        onClick={() => handleEdit(b)}
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        className="bg-red-500 text-white p-1 rounded"
                        onClick={() => handleDelete(b._id)}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Modal */}
      {showModal && editData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded w-full max-w-5xl max-h-[90vh] overflow-auto">
            <h3 className="text-lg font-semibold mb-4">Edit Booking</h3>

            {/* Guest */}
            <h4 className="font-semibold mb-2">Guest Details</h4>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Name" value={editData.guest?.name || ""} onChange={(e) => handleChange("guest", "name", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Address" value={editData.guest?.address || ""} onChange={(e) => handleChange("guest", "address", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Phone" value={editData.guest?.phone || ""} onChange={(e) => handleChange("guest", "phone", e.target.value)} className="border p-2" />
              <input type="email" placeholder="Email" value={editData.guest?.email || ""} onChange={(e) => handleChange("guest", "email", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Guest Type" value={editData.guest?.guestType || ""} onChange={(e) => handleChange("guest", "guestType", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Country/Place" value={editData.guest?.placeOrCountry || ""} onChange={(e) => handleChange("guest", "placeOrCountry", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Introduced" value={editData.guest?.introduced || ""} onChange={(e) => handleChange("guest", "introduced", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Introduced By" value={editData.guest?.introducedBy || ""} onChange={(e) => handleChange("guest", "introducedBy", e.target.value)} className="border p-2" />
            </div>

            {/* Stay */}
            <h4 className="font-semibold mb-2">Stay Details</h4>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <input type="date" value={editData.stay?.from ? editData.stay.from.split("T")[0] : ""} onChange={(e) => handleChange("stay", "from", e.target.value)} className="border p-2" />
              <input type="date" value={editData.stay?.to ? editData.stay.to.split("T")[0] : ""} onChange={(e) => handleChange("stay", "to", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Days" value={editData.stay?.days || ""} onChange={(e) => handleChange("stay", "days", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Season" value={editData.stay?.season || ""} onChange={(e) => handleChange("stay", "season", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Apartment" value={editData.stay?.apartment || ""} onChange={(e) => handleChange("stay", "apartment", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Floor" value={editData.stay?.floor || ""} onChange={(e) => handleChange("stay", "floor", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Unit" value={editData.stay?.unit || ""} onChange={(e) => handleChange("stay", "unit", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Booking Status" value={editData.stay?.bookingStatus || ""} onChange={(e) => handleChange("stay", "bookingStatus", e.target.value)} className="border p-2" />
            </div>

            {/* Pricing */}
            <h4 className="font-semibold mb-2">Pricing Details</h4>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <input type="text" placeholder="Tier Label" value={editData.pricing?.tierLabel || ""} onChange={(e) => handleChange("pricing", "tierLabel", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Base Daily" value={editData.pricing?.baseDaily || ""} onChange={(e) => handleChange("pricing", "baseDaily", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Season Label" value={editData.pricing?.seasonLabel || ""} onChange={(e) => handleChange("pricing", "seasonLabel", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Season Multiplier" value={editData.pricing?.seasonMultiplier || ""} onChange={(e) => handleChange("pricing", "seasonMultiplier", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Subtotal" value={editData.pricing?.subtotal || ""} onChange={(e) => handleChange("pricing", "subtotal", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Discount" value={editData.pricing?.discount || ""} onChange={(e) => handleChange("pricing", "discount", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Discount Type" value={editData.pricing?.discountType || ""} onChange={(e) => handleChange("pricing", "discountType", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Tax" value={editData.pricing?.tax || ""} onChange={(e) => handleChange("pricing", "tax", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Grand Total" value={editData.pricing?.grandTotal || ""} onChange={(e) => handleChange("pricing", "grandTotal", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Payment Type" value={editData.pricing?.paymentType || ""} onChange={(e) => handleChange("pricing", "paymentType", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Amount Paid" value={editData.pricing?.amountPaid || ""} onChange={(e) => handleChange("pricing", "amountPaid", e.target.value)} className="border p-2" />
              <input type="text" placeholder="Payment Status" value={editData.pricing?.paymentStatus || ""} onChange={(e) => handleChange("pricing", "paymentStatus", e.target.value)} className="border p-2" />
              <input type="number" placeholder="Balance" value={editData.pricing?.balance || ""} onChange={(e) => handleChange("pricing", "balance", e.target.value)} className="border p-2" />
            </div>

            <div className="flex justify-end mt-4 gap-2">
              <button className="bg-gray-400 px-4 py-2 text-base rounded" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="bg-green-500 text-white px-4 py-2 text-base rounded" onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
