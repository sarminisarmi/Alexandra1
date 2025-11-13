import React, { useState, useEffect } from "react";
import axios from "axios";

// GuestDetails Component
function GuestDetails({ guest, setGuest }) {
  const update = (key, value) => setGuest(prev => ({ ...prev, [key]: value }));

  return (
    <div className="bg-gradient-to-br from-white to-blue-50 p-6 rounded-xl shadow-lg border border-blue-100">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Guest Details</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
          <input
            type="text"
            value={guest.name}
            onChange={e => update("name", e.target.value)}
            placeholder="Enter guest full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number *</label>
          <input
            type="text"
            value={guest.phone}
            onChange={e => update("phone", e.target.value)}
            placeholder="+94 7x xxx xxxx"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Address</label>
          <input
            type="text"
            value={guest.address}
            onChange={e => update("address", e.target.value)}
            placeholder="Enter complete address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
          <input
            type="email"
            value={guest.email}
            onChange={e => update("email", e.target.value)}
            placeholder="guest@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Guest Type *</label>
          <select
            value={guest.guestType}
            onChange={e => update("guestType", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          >
            <option value="">Select guest type...</option>
            <option value="local">Local Guest</option>
            <option value="foreign">Foreign Guest</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            {guest.guestType === "local" ? "Place / District" : "Country"}
          </label>
          <input
            type="text"
            value={guest.placeOrCountry}
            onChange={e => update("placeOrCountry", e.target.value)}
            placeholder={guest.guestType === "local" ? "Enter district or city" : "Enter country"}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Introduced by someone?</label>
          <select
            value={guest.introduced}
            onChange={e => update("introduced", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        {guest.introduced === "yes" && (
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Introduced By</label>
            <input
              type="text"
              value={guest.introducedBy}
              onChange={e => update("introducedBy", e.target.value)}
              placeholder="Name or phone number of introducer"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
            />
          </div>
        )}
      </div>
    </div>
  );
}

// StayDetails Component
function StayDetails({ stay, setStay, calcs, setCalcs, numberWithCommas }) {
  const updateStay = (key, value) => setStay(prev => ({ ...prev, [key]: value }));
  const updateCalc = (key, value) => setCalcs(prev => ({ ...prev, [key]: value }));

  // Calculate extra amount based on type
  const calculateExtraAmount = (extra) => {
    if (!extra.type) return 0;
    
    switch (extra.type) {
      case "electricity":
        const units = extra.totalUnits || (extra.checkOutReading - extra.checkInReading);
        return (units || 0) * (extra.ratePerUnit || 0);
      case "water":
        return (extra.usageUnit || 0) * (extra.pricePerUnit || 0);
      case "others":
        return (extra.rate || 0) * (extra.unit || 0);
      default:
        return 0;
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-green-50 p-6 rounded-xl shadow-lg border border-green-100">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg flex items-center justify-center mr-3">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Stay Details</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Check-in Date & Time *</label>
          <input
            type="datetime-local"
            value={stay.from}
            onChange={e => updateStay("from", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Check-out Date & Time *</label>
          <input
            type="datetime-local"
            value={stay.to}
            onChange={e => updateStay("to", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Number of Days *</label>
          <input
            type="number"
            min="1"
            value={stay.days}
            onChange={e => updateStay("days", Math.max(1, Number(e.target.value) || 1))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
          <small className="text-gray-500 text-xs">Auto-calculated from dates; you may override.</small>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Season</label>
          <select
            value={stay.season}
            onChange={e => updateStay("season", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          >
            <option value="regular">Regular Season</option>
            <option value="peak">Peak Season</option>
            <option value="offpeak">Off-Peak Season</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Apartment *</label>
          <select
            value={stay.apartment}
            onChange={e => updateStay("apartment", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          >
            <option value="">Select apartment...</option>
            <option>Apartment 1</option>
            <option>Apartment 2</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Floor</label>
          <select
            value={stay.floor}
            onChange={e => updateStay("floor", e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          >
            <option value="">Select floor...</option>
            <option>Ground Floor</option>
            <option>First Floor</option>
            <option>Second Floor</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Unit Number (Optional)</label>
          <input
            type="text"
            value={stay.unit}
            onChange={e => updateStay("unit", e.target.value)}
            placeholder="e.g., A1, B2, etc."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Booking Status</label>
          <select
            value={stay.bookingStatus}
            onChange={e => {
              const newStatus = e.target.value;
              updateStay("bookingStatus", newStatus);
              // Clear custom status when selecting predefined options
              if (newStatus !== "other") {
                updateStay("customStatus", "");
              }
            }}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
          >
            <option value="">Select status...</option>
            <option value="done">Done</option>
            <option value="pending">Pending</option>
            <option value="other">Others</option>
          </select>
        </div>
        {stay.bookingStatus === "other" && (
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1">Custom Status</label>
            <input
              type="text"
              value={stay.customStatus}
              onChange={e => updateStay("customStatus", e.target.value)}
              placeholder="Enter custom status"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 bg-white hover:bg-gray-50"
            />
          </div>
        )}

        {/* Extra Services Section */}
        <div className="md:col-span-2 mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Extra Services</h3>
          </div>
                      <div className="space-y-4">
              {stay.extras && stay.extras.map((extra, index) => (
                <div key={index} className="bg-white p-4 rounded-lg border border-blue-200 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mr-2">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="font-semibold text-gray-800">Extra Service {index + 1}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const newExtras = stay.extras.filter((_, i) => i !== index);
                        updateStay("extras", newExtras);
                      }}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors duration-200"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-700">Service Type</label>
                      <select
                        value={extra.type}
                        onChange={e => {
                          const newExtras = [...stay.extras];
                          newExtras[index] = { ...extra, type: e.target.value };
                          updateStay("extras", newExtras);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Select service type...</option>
                        <option value="electricity">⚡ Electricity</option>
                        <option value="water">💧 Water</option>
                        <option value="others">🔧 Others</option>
                      </select>
                    </div>
                    
                    {extra.type === "electricity" && (
                      <>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">Rate per Unit (LKR)</label>
                          <input
                            type="number"
                            value={extra.ratePerUnit || ""}
                            onChange={e => {
                              const newExtras = [...stay.extras];
                              newExtras[index] = { ...extra, ratePerUnit: Number(e.target.value) || 0 };
                              updateStay("extras", newExtras);
                            }}
                            placeholder="0.00"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">Check-in Reading</label>
                          <input
                            type="number"
                            value={extra.checkInReading || ""}
                            onChange={e => {
                              const newExtras = [...stay.extras];
                              newExtras[index] = { ...extra, checkInReading: Number(e.target.value) || 0 };
                              updateStay("extras", newExtras);
                            }}
                            placeholder="0"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                      </>
                    )}
                    
                    {extra.type === "water" && (
                      <>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">Usage Units</label>
                          <input
                            type="number"
                            value={extra.usageUnit || ""}
                            onChange={e => {
                              const newExtras = [...stay.extras];
                              newExtras[index] = { ...extra, usageUnit: Number(e.target.value) || 0 };
                              updateStay("extras", newExtras);
                            }}
                            placeholder="0"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">Price per Unit (LKR)</label>
                          <input
                            type="number"
                            value={extra.pricePerUnit || ""}
                            onChange={e => {
                              const newExtras = [...stay.extras];
                              newExtras[index] = { ...extra, pricePerUnit: Number(e.target.value) || 0 };
                              updateStay("extras", newExtras);
                            }}
                            placeholder="0.00"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                      </>
                    )}
                    
                    {extra.type === "others" && (
                      <>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">Service Name</label>
                          <input
                            type="text"
                            value={extra.serviceName || ""}
                            onChange={e => {
                              const newExtras = [...stay.extras];
                              newExtras[index] = { ...extra, serviceName: e.target.value };
                              updateStay("extras", newExtras);
                            }}
                            placeholder="Enter service name"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">Rate (LKR)</label>
                          <input
                            type="number"
                            value={extra.rate || ""}
                            onChange={e => {
                              const newExtras = [...stay.extras];
                              newExtras[index] = { ...extra, rate: Number(e.target.value) || 0 };
                              updateStay("extras", newExtras);
                            }}
                            placeholder="0.00"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block text-sm font-semibold text-gray-700">Units</label>
                          <input
                            type="number"
                            value={extra.unit || ""}
                            onChange={e => {
                              const newExtras = [...stay.extras];
                              newExtras[index] = { ...extra, unit: Number(e.target.value) || 0 };
                              updateStay("extras", newExtras);
                            }}
                            placeholder="0"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                          />
                        </div>
                      </>
                    )}
                  </div>
                
                {/* Additional fields for electricity */}
                {extra.type === "electricity" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label>Check-out Meter Reading</label>
                      <input
                        type="number"
                        value={extra.checkOutReading || ""}
                        onChange={e => {
                          const newExtras = [...stay.extras];
                          newExtras[index] = { ...extra, checkOutReading: Number(e.target.value) || 0 };
                          updateStay("extras", newExtras);
                        }}
                        placeholder="Check-out reading"
            className="border rounded px-3 py-2 w-full"
          />
                    </div>
                    <div>
                      <label>Total Units</label>
                      <input
                        type="number"
                        value={extra.totalUnits || ""}
                        onChange={e => {
                          const newExtras = [...stay.extras];
                          newExtras[index] = { ...extra, totalUnits: Number(e.target.value) || 0 };
                          updateStay("extras", newExtras);
                        }}
                        placeholder="Total units"
                        className="border rounded px-3 py-2 w-full"
                      />
                    </div>
                  </div>
                )}
                
                {/* Total Amount Display */}
                <div className="mt-3 p-2 bg-gray-100 rounded">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Amount:</span>
                    <span className="font-bold">
                      LKR {numberWithCommas(calculateExtraAmount(extra))}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
                         <button
               type="button"
               onClick={() => {
                 const newExtra = {
                   type: "",
                   ratePerUnit: 0,
                   checkInReading: 0,
                   checkOutReading: 0,
                   totalUnits: 0,
                   usageUnit: 0,
                   pricePerUnit: 0,
                   serviceName: "",
                   rate: 0,
                   unit: 0
                 };
                 const newExtras = [...(stay.extras || []), newExtra];
                 updateStay("extras", newExtras);
               }}
               className="w-full border-2 border-dashed border-blue-400 rounded-lg p-4 text-blue-600 hover:bg-blue-50 hover:border-blue-500 transition-all duration-200 group"
             >
               <div className="flex items-center justify-center">
                 <svg className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                 </svg>
                 <span className="font-semibold">Add Extra Service</span>
               </div>
             </button>
          </div>
        </div>

        {/* Pricing summary controls */}
        <div className="md:col-span-2 mt-6 bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
          </div>
            <h3 className="text-xl font-bold text-gray-800">Pricing & Payment</h3>
          </div>
          
          <div className="space-y-3 mb-4">
            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-yellow-200">
              <span className="text-gray-700">Rate Tier (<strong className="text-blue-600">{calcs.tierLabel}</strong>)</span>
              <span className="font-semibold text-gray-800">LKR {calcs.baseDaily.toLocaleString()}</span>
          </div>
            <div className="flex justify-between items-center p-3 bg-white rounded-lg border border-yellow-200">
              <span className="text-gray-700">Season Multiplier (<strong className="text-green-600">{calcs.seasonLabel}</strong>)</span>
              <span className="font-semibold text-gray-800">× {calcs.seasonMultiplier.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-200">
              <span className="text-gray-700 font-semibold">Subtotal</span>
              <span className="font-bold text-blue-600 text-lg">LKR {Math.round(calcs.subtotal).toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mb-4 p-3 bg-white rounded-lg border border-yellow-200">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-700">Discount:</span>
            <input
              type="number"
                className="border border-gray-300 rounded px-3 py-2 w-24 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              value={calcs.discount}
              onChange={e => updateCalc("discount", e.target.value)}
              min="0"
            />
            <select
                className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              value={calcs.discountType}
              onChange={e => updateCalc("discountType", e.target.value)}
            >
              <option value="amount">LKR</option>
              <option value="percent">%</option>
            </select>
          </div>
            <div className="ml-auto">
              <span className="text-sm font-semibold text-gray-700">Tax: </span>
              <span className="font-semibold text-red-600">LKR {Math.round(calcs.tax).toLocaleString()}</span>
          </div>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200 mb-4">
            <span className="text-xl font-bold text-gray-800">Grand Total</span>
            <span className="text-2xl font-bold text-green-600">LKR {Math.round(calcs.grandTotal).toLocaleString()}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Payment Type</label>
              <select
                value={calcs.paymentType}
                onChange={e => {
                  const newPaymentType = e.target.value;
                  updateCalc("paymentType", newPaymentType);
                  // Auto-set amount paid for full payment
                  if (newPaymentType === "full") {
                    updateCalc("amountPaid", calcs.grandTotal);
                  } else if (newPaymentType === "advance") {
                    updateCalc("amountPaid", 0);
                  }
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200"
              >
                <option value="full">Full Payment</option>
                <option value="advance">Advance Payment</option>
                <option value="other">Other</option>
              </select>
            </div>
            {(calcs.paymentType === "advance" || calcs.paymentType === "other") && (
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">Amount Paid</label>
                <input
                  type="number"
                  min="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200"
                  value={calcs.amountPaid}
                  onChange={e => updateCalc("amountPaid", Number(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// BookingSummary Component
function BookingSummary({ guest, stay, calcs, numberWithCommas }) {
  return (
    <div className="bg-gradient-to-br from-white to-purple-50 p-6 rounded-xl shadow-lg border border-purple-100">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Booking Summary</h2>
      </div>
      
      <div className="space-y-4">
        {/* Guest Information */}
        <div className="bg-white p-4 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Guest Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div><span className="font-semibold text-gray-700">Name:</span> <span className="text-gray-800">{guest.name || "-"}</span></div>
            <div><span className="font-semibold text-gray-700">Phone:</span> <span className="text-gray-800">{guest.phone || "-"}</span></div>
            <div><span className="font-semibold text-gray-700">Type:</span> <span className="text-gray-800">{guest.guestType || "-"} {guest.placeOrCountry ? `(${guest.placeOrCountry})` : ""}</span></div>
          </div>
        </div>

        {/* Stay Information */}
        <div className="bg-white p-4 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Stay Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div><span className="font-semibold text-gray-700">Check-in:</span> <span className="text-gray-800">{stay.from ? new Date(stay.from).toLocaleString() : "-"}</span></div>
            <div><span className="font-semibold text-gray-700">Check-out:</span> <span className="text-gray-800">{stay.to ? new Date(stay.to).toLocaleString() : "-"}</span></div>
            <div><span className="font-semibold text-gray-700">Nights:</span> <span className="text-gray-800">{stay.days || 0}</span></div>
            <div><span className="font-semibold text-gray-700">Apartment:</span> <span className="text-gray-800">{stay.apartment || "-"} {stay.unit ? `#${stay.unit}` : ""}</span></div>
            <div><span className="font-semibold text-gray-700">Status:</span> <span className="text-gray-800">{stay.bookingStatus === "other" ? stay.customStatus : (stay.bookingStatus || "-")}</span></div>
          </div>
        </div>

        {/* Pricing Information */}
        <div className="bg-white p-4 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
            </svg>
            Pricing Details
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-700">Rate tier:</span> <span className="text-gray-800">{calcs.tierLabel} — LKR {numberWithCommas(calcs.baseDaily)}</span></div>
            <div className="flex justify-between"><span className="text-gray-700">Subtotal:</span> <span className="text-gray-800">LKR {numberWithCommas(Math.round(calcs.subtotal))}</span></div>
            <div className="flex justify-between"><span className="text-gray-700">Discount:</span> <span className="text-gray-800">{calcs.discountType === "percent" ? `${calcs.discount}%` : `LKR ${numberWithCommas(calcs.discount || 0)}`}</span></div>
            <div className="flex justify-between"><span className="text-gray-700">Tax:</span> <span className="text-gray-800">LKR {numberWithCommas(Math.round(calcs.tax))}</span></div>
        <hr className="my-2" />
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-800">Grand Total</span>
              <span className="text-xl font-bold text-green-600">LKR {numberWithCommas(Math.round(calcs.grandTotal))}</span>
            </div>
          </div>
        </div>

        {/* Payment Information */}
        <div className="bg-white p-4 rounded-lg border border-purple-200">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <svg className="w-5 h-5 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Payment Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div><span className="font-semibold text-gray-700">Payment:</span> <span className="text-gray-800">{calcs.paymentType} — {calcs.paymentStatus}</span></div>
            <div><span className="font-semibold text-gray-700">Amount Paid:</span> <span className="text-gray-800">LKR {numberWithCommas(Math.round(calcs.amountPaid || 0))}</span></div>
            <div><span className="font-semibold text-gray-700">Balance:</span> <span className="text-gray-800">LKR {numberWithCommas(Math.round(calcs.balance || 0))}</span></div>
          </div>
        </div>
        
        {/* Extra Services Summary */}
        {stay.extras && stay.extras.length > 0 && (
          <div className="mt-3">
        <hr className="my-2" />
            <p className="font-semibold">Extra Services:</p>
            {stay.extras.map((extra, index) => {
              const calculateExtraAmount = (extra) => {
                if (!extra.type) return 0;
                switch (extra.type) {
                  case "electricity":
                    const units = extra.totalUnits || (extra.checkOutReading - extra.checkInReading);
                    return (units || 0) * (extra.ratePerUnit || 0);
                  case "water":
                    return (extra.usageUnit || 0) * (extra.pricePerUnit || 0);
                  case "others":
                    return (extra.rate || 0) * (extra.unit || 0);
                  default:
                    return 0;
                }
              };
              
              return (
                <div key={index} className="text-xs ml-2">
                  <p><strong>{extra.type?.toUpperCase() || 'Unknown'}:</strong> 
                    {extra.type === "electricity" && ` ${extra.totalUnits || 0} units × LKR ${extra.ratePerUnit || 0}`}
                    {extra.type === "water" && ` ${extra.usageUnit || 0} units × LKR ${extra.pricePerUnit || 0}`}
                    {extra.type === "others" && ` ${extra.serviceName || 'Service'} - ${extra.unit || 0} × LKR ${extra.rate || 0}`}
                    <span className="ml-2">= LKR {numberWithCommas(Math.round(calculateExtraAmount(extra)))}</span>
                  </p>
        </div>
              );
            })}
            <div className="mt-2 font-semibold">
              <p>Extra Services Total: LKR {numberWithCommas(Math.round(
                stay.extras.reduce((total, extra) => {
                  const calculateExtraAmount = (extra) => {
                    if (!extra.type) return 0;
                    switch (extra.type) {
                      case "electricity":
                        const units = extra.totalUnits || (extra.checkOutReading - extra.checkInReading);
                        return (units || 0) * (extra.ratePerUnit || 0);
                      case "water":
                        return (extra.usageUnit || 0) * (extra.pricePerUnit || 0);
                      case "others":
                        return (extra.rate || 0) * (extra.unit || 0);
                      default:
                        return 0;
                    }
                  };
                  return total + calculateExtraAmount(extra);
                }, 0)
              ))}</p>
        </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Navbar Component
function Navbar({ onOpenPricing, onReset, onSave, onPrint }) {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-700 shadow-lg sticky top-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-3">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white">Booking Admin</h1>
        </div>
        <div className="flex gap-3">
          <button
            className="flex items-center px-4 py-2 bg-white bg-opacity-20 text-white rounded-lg hover:bg-white hover:bg-opacity-30 transition-all duration-200"
            onClick={onOpenPricing}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Pricing Settings
          </button>
          <button
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-200 shadow-md"
            onClick={onPrint}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Receipt
          </button>
          <button
            className="flex items-center px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 shadow-md"
            onClick={onReset}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset Form
          </button>
          <button
            className="flex items-center px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg font-semibold"
            onClick={onSave}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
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
        </div>
        <div className="grid grid-cols-3 gap-3 mt-3">
          <div>
            <label>Regular ×</label>
            <input
              type="number"
              step="0.01"
              className="border rounded px-3 py-2 w-full"
              value={pricing.mult.regular}
              onChange={e => setField("mult.regular", e.target.value)}
            />
          </div>
          <div>
            <label>Peak ×</label>
            <input
              type="number"
              step="0.01"
              className="border rounded px-3 py-2 w-full"
              value={pricing.mult.peak}
              onChange={e => setField("mult.peak", e.target.value)}
            />
          </div>
          <div>
            <label>Off-peak ×</label>
            <input
              type="number"
              step="0.01"
              className="border rounded px-3 py-2 w-full"
              value={pricing.mult.offpeak}
              onChange={e => setField("mult.offpeak", e.target.value)}
            />
          </div>
        </div>
        <div className="mt-3">
          <label>Tax %</label>
          <input
            type="number"
            step="0.1"
            className="border rounded px-3 py-2 w-44"
            value={pricing.taxPct}
            onChange={e => setField("taxPct", e.target.value)}
          />
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button className="px-3 py-1 border rounded" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Receipt Component for Printing
function Receipt({ guest, stay, calcs, numberWithCommas, receiptNo }) {
  const currentDate = new Date().toLocaleDateString();
  const checkInTime = "1:00 pm";
  const checkOutTime = "2:00 pm";

  // Calculate extra amount based on type
  const calculateExtraAmount = (extra) => {
    if (!extra.type) return 0;
    switch (extra.type) {
      case "electricity":
        const units = extra.totalUnits || (extra.checkOutReading - extra.checkInReading);
        return (units || 0) * (extra.ratePerUnit || 0);
      case "water":
        return (extra.usageUnit || 0) * (extra.pricePerUnit || 0);
      case "others":
        return (extra.rate || 0) * (extra.unit || 0);
      default:
        return 0;
    }
  };

  // Calculate total extra services amount
  const totalExtrasAmount = stay.extras ? stay.extras.reduce((total, extra) => total + calculateExtraAmount(extra), 0) : 0;

  return (
    <div className="receipt-container" style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      fontSize: '12px',
      lineHeight: '1.4'
    }}>
      {/* Header with Logo */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        marginBottom: '20px',
        borderBottom: '2px solid #333',
        paddingBottom: '10px'
      }}>
        {/* Logo Image */}
        <div style={{ 
          marginRight: '20px',
          width: '100px',
          height: '100px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img 
            src="../images/WhatsApp Image 2025-08-18 at 3.15.32 PM (1).jpeg" 
            alt="Alexandra Hotel Logo" 
            style={{ 
              maxWidth: '100%', 
              maxHeight: '100%',
              objectFit: 'contain'
            }}
          />
        </div>
        <div>
          <h1 style={{ 
            margin: '0', 
            fontSize: '24px', 
            fontWeight: 'bold',
            textTransform: 'uppercase'
          }}>
            THE ALEXANDRA HOTEL AND TOURISM GROUP
          </h1>
          <p style={{ margin: '2px 0', fontSize: '11px' }}>
            No. 202, Alexandra Road, Colorado Rd., Colorado, Western, Sri Lanka, 08000
          </p>
          <p style={{ margin: '2px 0', fontSize: '11px' }}>
            Email: pploy_a@shyahoo.com | Tel: +94 (74) 2037114
          </p>
        </div>
      </div>

      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2 style={{ 
          margin: '0', 
          fontSize: '18px', 
          fontWeight: 'bold',
          textTransform: 'uppercase'
        }}>
          RECEIPT / AGREEMENT
        </h2>
      </div>

      {/* Form Fields */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Date:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {currentDate}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Receipt No.:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {receiptNo}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Received with Thanks:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {guest.name || '________________'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>NIC / PP No.:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              ________________
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Customer Address:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {guest.address || '________________'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Customer Mobile No.:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {guest.phone || '________________'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Building Name:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {stay.apartment || '________________'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Complex / Property Address:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              No. 25C, Alexandra Road, Colombo 06
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Unit No.:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {stay.unit || '________________'}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Check-in Date & Time:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {stay.from ? new Date(stay.from).toLocaleDateString() + ' ' + checkInTime : '________________'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Check-out Date & Time:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {stay.to ? new Date(stay.to).toLocaleDateString() + ' ' + checkOutTime : '________________'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Duration:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              {stay.days || '0'} {stay.days === 1 ? 'day' : 'days'}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Rate - Per Day:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              LKR {numberWithCommas(calcs.baseDaily || 0)}
            </span>
          </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between' }}>
             <span style={{ fontWeight: 'bold' }}>Rate per Unit (Electricity):</span>
             <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
               {stay.extras && stay.extras.find(e => e.type === 'electricity') ? 
                 `LKR ${numberWithCommas(stay.extras.find(e => e.type === 'electricity').ratePerUnit || 0)}` : 
                 '________________'}
             </span>
           </div>
           <div style={{ display: 'flex', justifyContent: 'space-between' }}>
             <span style={{ fontWeight: 'bold' }}>Sum of Rupees (Deposit / Rent / Advance):</span>
             <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
               LKR {numberWithCommas(Math.round(calcs.grandTotal || 0))}
             </span>
           </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between' }}>
             <span style={{ fontWeight: 'bold' }}>Check-in Electricity Meter Reading:</span>
             <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
               {stay.extras && stay.extras.find(e => e.type === 'electricity') ? 
                 stay.extras.find(e => e.type === 'electricity').checkInReading || '________________' : 
                 '________________'}
             </span>
           </div>
           <div style={{ display: 'flex', justifyContent: 'space-between' }}>
             <span style={{ fontWeight: 'bold' }}>Check-out Electricity Meter Reading:</span>
             <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
               {stay.extras && stay.extras.find(e => e.type === 'electricity') ? 
                 stay.extras.find(e => e.type === 'electricity').checkOutReading || '________________' : 
                 '________________'}
             </span>
           </div>
           <div style={{ display: 'flex', justifyContent: 'space-between' }}>
             <span style={{ fontWeight: 'bold' }}>Total Units:</span>
             <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
               {stay.extras && stay.extras.find(e => e.type === 'electricity') ? 
                 stay.extras.find(e => e.type === 'electricity').totalUnits || '________________' : 
                 '________________'}
             </span>
           </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between' }}>
             <span style={{ fontWeight: 'bold' }}>Total Amount:</span>
             <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
               LKR {numberWithCommas(Math.round((calcs.grandTotal || 0) + totalExtrasAmount))}
             </span>
           </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Advance Paid:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              LKR {numberWithCommas(Math.round(calcs.amountPaid || 0))}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 'bold' }}>Balance to be Paid:</span>
            <span style={{ borderBottom: '1px solid #000', minWidth: '200px', textAlign: 'center' }}>
              LKR {numberWithCommas(Math.round(calcs.balance || 0))}
            </span>
          </div>
        </div>
      </div>

             {/* Extra Services Breakdown */}
       {stay.extras && stay.extras.length > 0 && (
         <div style={{ marginTop: '15px', borderTop: '1px solid #333', paddingTop: '10px' }}>
           <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 'bold', textAlign: 'center' }}>
             EXTRA SERVICES BREAKDOWN
           </h4>
           <div style={{ fontSize: '11px' }}>
             {stay.extras.map((extra, index) => (
               <div key={index} style={{ marginBottom: '8px', padding: '5px', border: '1px solid #ccc', borderRadius: '3px' }}>
                 <div style={{ fontWeight: 'bold', marginBottom: '3px' }}>
                   {extra.type?.toUpperCase() || 'UNKNOWN SERVICE'}
                 </div>
                 {extra.type === "electricity" && (
                   <div style={{ fontSize: '10px' }}>
                     <div>Rate per Unit: LKR {numberWithCommas(extra.ratePerUnit || 0)}</div>
                     <div>Check-in Reading: {extra.checkInReading || 0}</div>
                     <div>Check-out Reading: {extra.checkOutReading || 0}</div>
                     <div>Total Units: {extra.totalUnits || 0}</div>
                     <div style={{ fontWeight: 'bold', marginTop: '2px' }}>
                       Amount: LKR {numberWithCommas(Math.round(calculateExtraAmount(extra)))}
                     </div>
                   </div>
                 )}
                 {extra.type === "water" && (
                   <div style={{ fontSize: '10px' }}>
                     <div>Usage Units: {extra.usageUnit || 0}</div>
                     <div>Price per Unit: LKR {numberWithCommas(extra.pricePerUnit || 0)}</div>
                     <div style={{ fontWeight: 'bold', marginTop: '2px' }}>
                       Amount: LKR {numberWithCommas(Math.round(calculateExtraAmount(extra)))}
                     </div>
                   </div>
                 )}
                 {extra.type === "others" && (
                   <div style={{ fontSize: '10px' }}>
                     <div>Service: {extra.serviceName || 'Unknown'}</div>
                     <div>Rate: LKR {numberWithCommas(extra.rate || 0)}</div>
                     <div>Units: {extra.unit || 0}</div>
                     <div style={{ fontWeight: 'bold', marginTop: '2px' }}>
                       Amount: LKR {numberWithCommas(Math.round(calculateExtraAmount(extra)))}
                     </div>
                   </div>
                 )}
               </div>
             ))}
             <div style={{ 
               marginTop: '10px', 
               padding: '8px', 
               backgroundColor: '#f0f0f0', 
               borderRadius: '3px',
               fontWeight: 'bold',
               textAlign: 'center'
             }}>
               Extra Services Total: LKR {numberWithCommas(Math.round(totalExtrasAmount))}
             </div>
           </div>
         </div>
       )}

       {/* Fixed Times */}
       <div style={{ marginTop: '15px', textAlign: 'center' }}>
         <p style={{ margin: '5px 0', fontSize: '11px' }}>
           <strong>Check-in Time:</strong> {checkInTime} | <strong>Check-out Time:</strong> {checkOutTime}
         </p>
       </div>

      {/* Certification Statement */}
      <div style={{ marginTop: '20px', textAlign: 'center' }}>
        <p style={{ margin: '0', fontSize: '11px', fontStyle: 'italic' }}>
          I hereby certify that the above details are correct and agreed to the terms and conditions overleaf.
        </p>
      </div>

      {/* Signature and Office Use Sections */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '20px', 
        marginTop: '30px' 
      }}>
        <div style={{ 
          border: '2px solid #333', 
          height: '80px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          position: 'relative'
        }}>
          <span style={{ fontWeight: 'bold' }}>Signature of Lessee</span>
        </div>
        <div style={{ 
          border: '2px solid #333', 
          height: '80px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          position: 'relative'
        }}>
          <span style={{ fontWeight: 'bold' }}>For Office Use Only</span>
        </div>
      </div>
    </div>
  );
}

// Toast Component
function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-5 right-5 bg-green-600 text-white px-4 py-2 rounded shadow z-40 flex items-center">
      <span className="mr-3">{message}</span>
      <button onClick={onClose} className="text-white font-bold">✕</button>
    </div>
  );
}

// Main App Component
export default function App() {
  const [guest, setGuest] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    guestType: "",
    placeOrCountry: "",
    introduced: "no",
    introducedBy: ""
  });

  const [stay, setStay] = useState({
    from: "",
    to: "",
    days: 1,
    season: "regular",
    apartment: "",
    floor: "",
    unit: "",
    bookingStatus: "",
    customStatus: "",
    extras: []
  });

  const [pricing, setPricing] = useState({
    rate13: 5000,
    rate46: 6000,
    rate7p: 10000,
    mult: { regular: 1.0, peak: 1.25, offpeak: 0.9 },
    taxPct: 0
  });

  const [calcs, setCalcs] = useState({
    tierLabel: "1-3 days",
    baseDaily: 5000,
    seasonLabel: "Regular",
    seasonMultiplier: 1.0,
    subtotal: 5000,
    discount: 0,
    discountType: "amount",
    tax: 0,
    grandTotal: 5000,
    paymentType: "full",
    amountPaid: 0,
    paymentStatus: "pending",
    balance: 5000,
  });

  const [toastMsg, setToastMsg] = useState("");
  const [showPricing, setShowPricing] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptNo, setReceiptNo] = useState("");

  // Number formatter
  const numberWithCommas = num => num?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  // Recalculate price whenever stay or pricing or discount changes
  useEffect(() => {
    // Calculate days from dates if possible
    let daysCalc = stay.days;

    if (stay.from && stay.to) {
      const fromDate = new Date(stay.from);
      const toDate = new Date(stay.to);
      const diffMs = toDate - fromDate;
      if (diffMs > 0) {
        daysCalc = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      }
    }

    // Determine base rate by days range
    let baseDaily;
    let tierLabel;
    if (daysCalc <= 3) {
      baseDaily = pricing.rate13;
      tierLabel = "1-3 days";
    } else if (daysCalc <= 6) {
      baseDaily = pricing.rate46;
      tierLabel = "4-6 days";
    } else {
      baseDaily = pricing.rate7p;
      tierLabel = "7+ days";
    }

    // Season multiplier & label
    const seasonMultiplier = pricing.mult[stay.season] || 1;
    const seasonLabel = stay.season.charAt(0).toUpperCase() + stay.season.slice(1);

    // Subtotal = baseDaily * days * seasonMultiplier
    const subtotal = baseDaily * daysCalc * seasonMultiplier;

    // Discount calc
    let discountValue = Number(calcs.discount) || 0;
    if (calcs.discountType === "percent") {
      discountValue = (subtotal * discountValue) / 100;
    }

    // Tax calc
    const tax = ((subtotal - discountValue) * (pricing.taxPct || 0)) / 100;

    // Grand total
    const grandTotal = subtotal - discountValue + tax;

    // Payment status calculation based on payment type
    let paymentStatus = "pending";
    let balance = grandTotal;
    let amountPaid = Number(calcs.amountPaid) || 0;

    if (calcs.paymentType === "full") {
      paymentStatus = "done";
      balance = 0;
      amountPaid = grandTotal;
    } else if (calcs.paymentType === "advance") {
      paymentStatus = "pending";
      balance = grandTotal - amountPaid;
    } else if (calcs.paymentType === "other") {
      if (amountPaid >= grandTotal) {
        paymentStatus = "done";
        balance = 0;
      } else if (amountPaid > 0) {
        paymentStatus = "partial";
        balance = grandTotal - amountPaid;
      } else {
        paymentStatus = "pending";
        balance = grandTotal;
      }
    }

    setCalcs(prev => ({
      ...prev,
      tierLabel,
      baseDaily,
      seasonLabel,
      seasonMultiplier,
      subtotal,
      tax,
      grandTotal,
      discount: Number(calcs.discount) || 0,
      paymentStatus,
      balance,
      amountPaid,
    }));

    setStay(prev => ({ ...prev, days: daysCalc }));
  }, [stay.from, stay.to, stay.days, stay.season, pricing, calcs.discount, calcs.discountType, calcs.amountPaid]);

  // Reset form
  const resetForm = () => {
    setGuest({
      name: "",
      address: "",
      phone: "",
      email: "",
      guestType: "",
      placeOrCountry: "",
      introduced: "no",
      introducedBy: ""
    });
    setStay({
      from: "",
      to: "",
      days: 1,
      season: "regular",
      apartment: "",
      floor: "",
      unit: "",
      bookingStatus: "",
      customStatus: "",
      extras: []
    });
    setCalcs(prev => ({
      ...prev,
      discount: 0,
      discountType: "amount",
      paymentType: "full",
      amountPaid: 0,
      paymentStatus: "pending",
      balance: 0,
      grandTotal: 0,
    }));
  };

  // Generate receipt number
  const generateReceiptNo = () => {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `AH${year}${month}${day}${random}`;
  };

  // Print receipt function
  const handlePrint = () => {
    // Basic validation
    if (!guest.name || !guest.phone || !guest.guestType) {
      setToastMsg("Please fill all required guest fields (name, phone, guest type).");
      return;
    }
    if (!stay.from || !stay.to || !stay.days) {
      setToastMsg("Please fill all required stay fields (from, to, days).");
      return;
    }
    if (!calcs.grandTotal || calcs.grandTotal <= 0) {
      setToastMsg("Invalid total price.");
      return;
    }

    // Generate receipt number
    const newReceiptNo = generateReceiptNo();
    setReceiptNo(newReceiptNo);
    setShowReceipt(true);

    // Use setTimeout to ensure state is updated before printing
    setTimeout(() => {
      const printContent = document.getElementById('printable-receipt');
      const printWindow = window.open('', '_blank');
      
      printWindow.document.write(`
        <html>
          <head>
            <title>Print Receipt</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                font-size: 12px;
                line-height: 1.4;
                margin: 0;
                padding: 20px;
              }
              .no-print {
                display: none;
              }
              .receipt-container {
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
              }
              @media print {
                body {
                  padding: 0;
                }
                .receipt-container {
                  margin: 0;
                  padding: 20px;
                  max-width: none;
                }
              }
            </style>
          </head>
          <body>
            ${printContent.innerHTML}
          </body>
        </html>
      `);
      
      printWindow.document.close();
      printWindow.focus();
      
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
        setShowReceipt(false);
      }, 250);
    }, 100);
  };

  // Save booking function
  const handleSave = async () => {
    // Basic validation
    if (!guest.name || !guest.phone || !guest.guestType) {
      setToastMsg("Please fill all required guest fields (name, phone, guest type).");
      return;
    }
    if (!stay.from || !stay.to || !stay.days) {
      setToastMsg("Please fill all required stay fields (from, to, days).");
      return;
    }
    if (!calcs.grandTotal || calcs.grandTotal <= 0) {
      setToastMsg("Invalid total price.");
      return;
    }

    // Prepare payload matching backend schema
    const payload = {
      guest: {
        name: guest.name,
        address: guest.address,
        phone: guest.phone,
        email: guest.email,
        guestType: guest.guestType,
        placeOrCountry: guest.placeOrCountry,
        introduced: guest.introduced,
        introducedBy: guest.introducedBy,
      },
      stay: {
        from: new Date(stay.from),
        to: new Date(stay.to),
        days: stay.days,
        season: stay.season,
        apartment: stay.apartment,
        floor: stay.floor,
        unit: stay.unit,
        bookingStatus: stay.bookingStatus === "other" ? stay.customStatus : stay.bookingStatus,
        extras: stay.extras || [],
      },
      pricing: {
        tierLabel: calcs.tierLabel,
        baseDaily: calcs.baseDaily,
        seasonLabel: calcs.seasonLabel,
        seasonMultiplier: calcs.seasonMultiplier,
        subtotal: calcs.subtotal,
        discount: calcs.discount,
        discountType: calcs.discountType,
        tax: calcs.tax,
        grandTotal: calcs.grandTotal,
        paymentType: calcs.paymentType,
        amountPaid: calcs.amountPaid,
        paymentStatus: calcs.paymentStatus,
        balance: calcs.balance,
      },
    };

    try {
      const res = await axios.post("http://localhost:5000/api/bookings", payload);
      setToastMsg("Booking saved successfully!");
      resetForm();
    } catch (error) {
      setToastMsg(
        "Failed to save booking: " +
          (error.response?.data?.message || error.message || "Unknown error")
      );
    }
  };

  return (
    <>
      {/* Print-only receipt */}
      {showReceipt && (
        <div id="printable-receipt" className="print-only">
          <Receipt 
            guest={guest} 
            stay={stay} 
            calcs={calcs} 
            numberWithCommas={numberWithCommas}
            receiptNo={receiptNo}
          />
        </div>
      )}

      {/* Main application */}
      <div className="no-print">
        <Navbar
          onOpenPricing={() => setShowPricing(true)}
          onReset={resetForm}
          onSave={handleSave}
          onPrint={handlePrint}
        />

        <main className="max-w-7xl mx-auto p-6 space-y-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Create New Booking</h1>
            <p className="text-gray-600">Fill in the details below to create a new booking</p>
          </div>
          <GuestDetails guest={guest} setGuest={setGuest} />
          <StayDetails stay={stay} setStay={setStay} calcs={calcs} setCalcs={setCalcs} numberWithCommas={numberWithCommas} />
          <BookingSummary guest={guest} stay={stay} calcs={calcs} numberWithCommas={numberWithCommas} />
        </main>

        <PricingModal
          isOpen={showPricing}
          onClose={() => setShowPricing(false)}
          pricing={pricing}
          setPricing={setPricing}
        />

        <Toast message={toastMsg} onClose={() => setToastMsg("")} />
      </div>
    </>
  );
}