export default function DoctorCard({ doctor }) {
  return (
    <div className="border p-4 rounded shadow-md bg-white">
      <h3 className="text-xl font-bold text-blue-700">{doctor.name}</h3>
      <p className="text-gray-700">{doctor.speciality} ({doctor.experience} yrs)</p>
      <p className="text-gray-600">Location: {doctor.location}</p>
      <p className="text-gray-600">Consultation Fee: ₹{doctor.fee}</p>
      <p className="text-yellow-600">Rating: ⭐ {doctor.rating} ({doctor.reviews} reviews)</p>
      <button className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
        Book Clinic Visit
      </button>
    </div>
  );
}
