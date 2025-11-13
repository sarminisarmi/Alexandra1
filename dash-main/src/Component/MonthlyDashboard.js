import React, { useState, useEffect } from "react";
import axios from "axios";

// GuestDetails Component
function GuestDetails({ guest, setGuest }) {
  const update = (key, value) => setGuest(prev => ({ ...prev, [key]: value }));

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-3">Guest Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label>Name</label>
          <input
            type="text"
            value={guest.name}
            onChange={e => update("name", e.target.value)}
            placeholder="Guest name"
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div>
          <label>Phone</label>
          <input
            type="text"
            value={guest.phone}
            onChange={e => update("phone", e.target.value)}
            placeholder="+94 7x xxx xxxx"
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div>
          <label>Address</label>
          <input
            type="text"
            value={guest.address}
            onChange={e => update("address", e.target.value)}
            placeholder="Optional"
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={guest.email}
            onChange={e => update("email", e.target.value)}
            placeholder="name@example.com"
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div>
          <label>Guest Type</label>
          <select
            value={guest.guestType}
            onChange={e => update("guestType", e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select...</option>
            <option value="local">Local</option>
            <option value="foreign">Foreign</option>
          </select>
        </div>
        <div>
          <label>{guest.guestType === "local" ? "Place / District" : "Country"}</label>
          <input
            type="text"
            value={guest.placeOrCountry}
            onChange={e => update("placeOrCountry", e.target.value)}
            placeholder="District/City or Country"
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div>
          <label>Introduced?</label>
          <select
            value={guest.introduced}
            onChange={e => update("introduced", e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        {guest.introduced === "yes" && (
          <div>
            <label>Introduced By</label>
            <input
              type="text"
              value={guest.introducedBy}
              onChange={e => update("introducedBy", e.target.value)}
              placeholder="Name / Phone"
              className="border rounded px-3 py-2 w-full"
            />
          </div>
        )}
      </div>
    </div>
  );
}

// StayDetails Component
function StayDetails({ stay, setStay, calcs, setCalcs }) {
  const updateStay = (key, value) => setStay(prev => ({ ...prev, [key]: value }));
  const updateCalc = (key, value) => setCalcs(prev => ({ ...prev, [key]: value }));

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-3">Stay Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label>From (Check-in)</label>
          <input
            type="datetime-local"
            value={stay.from}
            onChange={e => updateStay("from", e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div>
          <label>To (Check-out)</label>
          <input
            type="datetime-local"
            value={stay.to}
            onChange={e => updateStay("to", e.target.value)}
            className="border rounded px-3 py-2 w-full"
          />
        </div>
        <div>
          <label>Number of Days</label>
          <input
            type="number"
            min="1"
            value={stay.days}
            onChange={e => updateStay("days", Math.max(1, Number(e.target.value) || 1))}
            className="border rounded px-3 py-2 w-full"
          />
          <small className="text-gray-500">Auto-calculated from dates; you may override.</small>
        </div>
        <div>
          <label>Season</label>
          <select
            value={stay.season}
            onChange={e => updateStay("season", e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="regular">Regular</option>
            <option value="peak">Peak</option>
            <option value="offpeak">Off-peak</option>
          </select>
        </div>
        <div>
          <label>Apartment</label>
          <select
            value={stay.apartment}
            onChange={e => updateStay("apartment", e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select...</option>
            <option>Apartment 1</option>
            <option>Apartment 2</option>
          </select>
        </div>
        <div>
          <label>Floor</label>
          <select
            value={stay.floor}
            onChange={e => updateStay("floor", e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">Select...</option>
            <option>Ground</option>
            <option>First</option>
            <option>Second</option>
          </select>
        </div>
        <div>
          <label>Unit # (optional)</label>
          <input
            type="text"
            value={stay.unit}
            onChange={e => updateStay("unit", e.target.value)}
            placeholder="e.g., A1"
            className="border rounded px-3 py-2 w-full"
          />
        </div>

        {/* Pricing summary controls */}
        <div className="md:col-span-2 mt-3 bg-yellow-50 p-3 rounded">
          <div className="flex justify-between">
            <span>Rate Tier (<strong>{calcs.tierLabel}</strong>)</span>
            <span>LKR {calcs.baseDaily.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Season Multiplier ({calcs.seasonLabel})</span>
            <span>× {calcs.seasonMultiplier.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>LKR {Math.round(calcs.subtotal).toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <input
              type="number"
              className="border rounded px-2 py-1 w-28"
              value={calcs.discount}
              onChange={e => updateCalc("discount", e.target.value)}
              min="0"
            />
            <select
              className="border rounded px-2 py-1"
              value={calcs.discountType}
              onChange={e => updateCalc("discountType", e.target.value)}
            >
              <option value="amount">LKR</option>
              <option value="percent">%</option>
            </select>
            <span className="ml-auto">Tax: LKR {Math.round(calcs.tax).toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mt-3">
            <strong>Grand Total</strong>
            <strong>LKR {Math.round(calcs.grandTotal).toLocaleString()}</strong>
          </div>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label>Payment Type</label>
              <select
                value={calcs.paymentType}
                onChange={e => {
                  const newPaymentType = e.target.value;
                  updateCalc("paymentType", newPaymentType);
                  if (newPaymentType === "full") {
                    updateCalc("amountPaid", calcs.grandTotal);
                  } else if (newPaymentType === "advance") {
                    updateCalc("amountPaid", 0);
                  }
                }}
                className="border rounded px-3 py-2 w-full"
              >
                <option value="full">Full</option>
                <option value="advance">Advance</option>
                <option value="other">Other</option>
              </select>
            </div>
            {(calcs.paymentType === "advance" || calcs.paymentType === "other") && (
              <div>
                <label>Amount Paid</label>
                <input
                  type="number"
                  min="0"
                  className="border rounded px-3 py-2 w-full"
                  value={calcs.amountPaid}
                  onChange={e => updateCalc("amountPaid", Number(e.target.value) || 0)}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// BookingStatus Component
function BookingStatus({ bookingStatus, setBookingStatus }) {
  const updateStatus = (value) => setBookingStatus(prev => ({ ...prev, status: value }));

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-3">Booking Status</h2>
      <div className="flex gap-3 items-center">
        <select
          value={bookingStatus.status}
          onChange={e => updateStatus(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="pending">Pending</option>
          <option value="done">Done</option>
          <option value="other">Other</option>
        </select>
        {bookingStatus.status === "other" && (
          <input
            type="text"
            value={bookingStatus.customStatus}
            onChange={e => setBookingStatus(prev => ({ ...prev, customStatus: e.target.value }))}
            placeholder="Enter custom status"
            className="border rounded px-3 py-2"
          />
        )}
      </div>
    </div>
  );
}

// BookingSummary Component
function BookingSummary({ guest, stay, calcs, bookingStatus, numberWithCommas }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold mb-3">Booking Summary</h2>
      <div className="text-sm space-y-2">
        <p><strong>Guest:</strong> {guest.name || "-"}</p>
        <p><strong>Phone:</strong> {guest.phone || "-"}</p>
        <p><strong>Type:</strong> {guest.guestType || "-"} {guest.placeOrCountry ? `(${guest.placeOrCountry})` : ""}</p>
        <hr className="my-2" />
        <p><strong>Check-in:</strong> {stay.from ? new Date(stay.from).toLocaleString() : "-"}</p>
        <p><strong>Check-out:</strong> {stay.to ? new Date(stay.to).toLocaleString() : "-"}</p>
        <p><strong>Nights:</strong> {stay.days || 0}</p>
        <p><strong>Apartment:</strong> {stay.apartment || "-"} {stay.unit ? `#${stay.unit}` : ""}</p>
        <hr className="my-2" />
        <p><strong>Rate tier:</strong> {calcs.tierLabel} — LKR {numberWithCommas(calcs.baseDaily)}</p>
        <p><strong>Subtotal:</strong> LKR {numberWithCommas(Math.round(calcs.subtotal))}</p>
        <p><strong>Discount:</strong> {calcs.discountType === "percent" ? `${calcs.discount}%` : `LKR ${numberWithCommas(calcs.discount || 0)}`}</p>
        <p><strong>Tax:</strong> LKR {numberWithCommas(Math.round(calcs.tax))}</p>
        <div className="mt-2 flex justify-between items-center">
          <div className="text-lg font-semibold">Grand Total</div>
          <div className="text-xl font-bold">LKR {numberWithCommas(Math.round(calcs.grandTotal))}</div>
        </div>
        <div className="mt-2">
          <p><strong>Payment:</strong> {calcs.paymentType} — {calcs.paymentStatus}</p>
          <p><strong>Amount Paid:</strong> LKR {numberWithCommas(Math.round(calcs.amountPaid || 0))}</p>
          <p><strong>Balance:</strong> LKR {numberWithCommas(Math.round(calcs.balance || 0))}</p>
          <p><strong>Booking Status:</strong> {bookingStatus.status === "other" ? bookingStatus.customStatus || "Other" : bookingStatus.status}</p>
        </div>
      </div>
    </div>
  );
}

// Navbar Component
function Navbar({ onOpenPricing, onReset, onSave }) {
  return (
    <nav className="bg-white border-b sticky top-0 z-20">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <h1 className="text-lg font-bold">Booking Admin</h1>
        <div className="flex gap-2">
          <button
            className="border px-3 py-1 rounded text-gray-600 hover:bg-gray-100"
            onClick={onOpenPricing}
          >
            Pricing Settings
          </button>
          <button
            className="border border-red-500 text-red-500 px-3 py-1 rounded hover:bg-red-50"
            onClick={onReset}
          >
            Reset Form
          </button>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
            onClick={onSave}
          >
            Save Booking
          </button>
        </div>
      </div>
    </nav>
  );
}

// PricingModal Component
function PricingModal({ isOpen, onClose, pricing, setPricing }) {
  if (!isOpen) return null;

  const setField = (key, value) => {
    if (key.startsWith("mult.")) {
      const subkey = key.split(".")[1];
      setPricing(prev => ({ ...prev, mult: { ...prev.mult, [subkey]: Number(value) } }));
    } else {
      setPricing(prev => ({ ...prev, [key]: Number(value) }));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 z-30 flex items-center justify-center p-4">
      <div className="bg-white rounded shadow w-full max-w-xl p-5">
        <h3 className="font-bold mb-4">Pricing Settings (Super Admin)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label>1–3 days rate (per day)</label>
            <input
              type="number"
              className="border rounded px-3 py-2 w-full"
              value={pricing.rate13}
              onChange={e => setField("rate13", e.target.value)}
            />
          </div>
          <div>
            <label>4–6 days rate (per day)</label>
            <input
              type="number"
              className="border rounded px-3 py-2 w-full"
              value={pricing.rate46}
              onChange={e => setField("rate46", e.target.value)}
            />
          </div>
          <div>
            <label>7+ days rate (per day)</label>
            <input
              type="number"
              className="border rounded px-3 py-2 w-full"
              value={pricing.rate7p}
              onChange={e => setField("rate7p", e.target.value)}
            />
          </div>
          <div>
            <label>Peak Multiplier</label>
            <input
              type="number"
              step="0.1"
              className="border rounded px-3 py-2 w-full"
              value={pricing.mult.peak}
              onChange={e => setField("mult.peak", e.target.value)}
            />
          </div>
          <div>
            <label>Offpeak Multiplier</label>
            <input
              type="number"
              step="0.1"
              className="border rounded px-3 py-2 w-full"
              value={pricing.mult.offpeak}
              onChange={e => setField("mult.offpeak", e.target.value)}
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button className="px-3 py-1 border rounded" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

// Main BookingForm App
export default function BookingForm() {
  const [guest, setGuest] = useState({
    name: "",
    phone: "",
    address: "",
    email: "",
    guestType: "",
    placeOrCountry: "",
    introduced: "no",
    introducedBy: "",
  });

  const [stay, setStay] = useState({
    from: "",
    to: "",
    days: 1,
    season: "regular",
    apartment: "",
    floor: "",
    unit: "",
  });

  const [calcs, setCalcs] = useState({
    tierLabel: "1–3 days",
    baseDaily: 5000,
    seasonLabel: "Regular",
    seasonMultiplier: 1,
    subtotal: 5000,
    discount: 0,
    discountType: "amount",
    tax: 0,
    grandTotal: 5000,
    paymentType: "full",
    amountPaid: 0,
    balance: 0,
  });

  const [bookingStatus, setBookingStatus] = useState({
    status: "pending",
    customStatus: "",
  });

  const [pricingModal, setPricingModal] = useState(false);
  const [pricing, setPricing] = useState({
    rate13: 5000,
    rate46: 4500,
    rate7p: 4000,
    mult: { peak: 1.2, offpeak: 0.9 },
  });

  // Helper
  const numberWithCommas = (x) => x.toLocaleString();

  const handleReset = () => {
    setGuest({
      name: "",
      phone: "",
      address: "",
      email: "",
      guestType: "",
      placeOrCountry: "",
      introduced: "no",
      introducedBy: "",
    });
    setStay({
      from: "",
      to: "",
      days: 1,
      season: "regular",
      apartment: "",
      floor: "",
      unit: "",
    });
    setCalcs({
      tierLabel: "1–3 days",
      baseDaily: 5000,
      seasonLabel: "Regular",
      seasonMultiplier: 1,
      subtotal: 5000,
      discount: 0,
      discountType: "amount",
      tax: 0,
      grandTotal: 5000,
      paymentType: "full",
      amountPaid: 0,
      balance: 0,
    });
    setBookingStatus({ status: "pending", customStatus: "" });
  };

  const handleSave = () => {
    const payload = {
      guest,
      stay,
      calcs,
      bookingStatus: bookingStatus.status === "other" ? bookingStatus.customStatus : bookingStatus.status,
    };

    console.log("Saving booking:", payload);
    // axios.post("/api/bookings", payload).then(res => console.log(res.data));
    alert("Booking saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        onOpenPricing={() => setPricingModal(true)}
        onReset={handleReset}
        onSave={handleSave}
      />

      <div className="max-w-6xl mx-auto p-4 space-y-4">
        <GuestDetails guest={guest} setGuest={setGuest} />
        <StayDetails stay={stay} setStay={setStay} calcs={calcs} setCalcs={setCalcs} />
        <BookingStatus bookingStatus={bookingStatus} setBookingStatus={setBookingStatus} />
        <BookingSummary
          guest={guest}
          stay={stay}
          calcs={calcs}
          bookingStatus={bookingStatus}
          numberWithCommas={numberWithCommas}
        />
      </div>

      <PricingModal
        isOpen={pricingModal}
        onClose={() => setPricingModal(false)}
        pricing={pricing}
        setPricing={setPricing}
      />
    </div>
  );
}
