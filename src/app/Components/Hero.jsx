"use client";
import { useState } from "react";
import axios from "axios";
import { MapPin, Search } from "lucide-react";

export default function Hero() {
  const [location, setLocation] = useState("Bangalore");
  const [speciality, setSpeciality] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");

 const handleSearch = async () => {
  if (location && speciality) {
    try {
      const response = await axios.get(`http://localhost:9092/api/doctors/search`, {
        params: { location, speciality }
      });
      if (response.data.length > 0) {
        setDoctors(response.data);
        setError("");
      } else {
        setDoctors([]);
        setError("No doctors found.");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      setDoctors([]);
      setError("Error fetching doctors. Try again later.");
    }
  }
};


  return (
    <div id="/" className="p-6 pt-24 text-center bg-gray-100 min-h-screen">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-blue-700">
        Find and Book Doctors
      </h1>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-8">
        <div className="relative w-72">
          <MapPin className="absolute top-3 left-2 text-gray-400" size={18} />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full pl-8 pr-4 py-2 border rounded bg-white text-black"
            placeholder="Enter City"
          />
        </div>
        <div className="relative w-72">
          <Search className="absolute top-3 left-2 text-gray-400" size={18} />
          <input
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="w-full pl-8 pr-4 py-2 border rounded bg-white text-black"
            placeholder="Search Speciality"
          />
        </div>
      </div>

      {/* Error message */}
      {error && <p className="text-red-500 text-lg">{error}</p>}
      
      
      
      {doctors.length > 0 && (
  <p className="text-lg font-medium text-gray-800 mb-4">
    {doctors.length}{" "}
    {speciality.charAt(0).toUpperCase() + speciality.slice(1)}{speciality.endsWith("s") ? "" : "s"}{" "}
    available in {location}
  </p>
)}


      {/* Doctor Cards */}
      <div className="flex flex-wrap justify-center gap-6 mt-8">
        {doctors.map((doc, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-4 w-80 text-left transition hover:scale-105"
          >
            <h2 className="text-xl font-semibold text-blue-700">{doc.name}</h2>
            <p className="text-gray-600">{doc.speciality}</p>
            <p className="text-sm text-gray-500">Location: {doc.location}</p>
            <p className="text-sm text-gray-500">Experience: {doc.experience} years</p>
            <p className="text-sm text-gray-500">Fee: ₹{doc.fee}</p>
            <p className="text-sm text-gray-500">Rating: {doc.rating} ⭐ ({doc.reviews} reviews)</p>
          </div>
        ))}
      </div>
    </div>
  );
}
