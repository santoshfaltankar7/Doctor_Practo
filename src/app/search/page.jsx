"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import DoctorCard from "../Components/DoctorCard";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const location = searchParams.get("location");
  const speciality = searchParams.get("speciality");

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location && speciality) {
      setLoading(true);
      axios
        .get(`http://localhost:9092/api/doctors/search?location=${location}&speciality=${speciality}`)
       .then((res) => {
        console.log("Response from backend:", res.data); // 👈 Check here
        setDoctors(res.data);
      })
        .catch((err) => console.error("Fetch error:", err))
        .finally(() => setLoading(false));
    }
  }, [location, speciality]);

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold text-center mb-6">
        Doctors in {location} for {speciality}
      </h2>

      {loading ? (
        <p className="text-center text-blue-500">Loading...</p>
      ) : doctors.length === 0 ? (
        <p className="text-center text-red-500">No doctors found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor, idx) => (
            <DoctorCard key={idx} doctor={doctor} />
          
          ))}
        </div>
      )}
    </div>
  );
}
