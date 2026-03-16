'use client';

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getDoctors } from "@/app/(commonLayout)/consultation/doctor/_actions";




const DoctorList: React.FC = () => {
  // useQuery will automatically use the hydrated data from server
  const { data } = useQuery({
    queryKey: ["doctors"],
    queryFn: getDoctors, // function reference only
    staleTime: 5 * 60 * 1000, // optional: keep cache fresh for 5 min
  });

  if (data&&data.length === 0) return <div>No doctors found.</div>;

  const doctors = data.data;

  return (
    <div className="space-y-6">
      {/* Meta info */}
      <div className="text-sm text-gray-500">
        Total Doctors: {data.meta.total} | Page: {data.meta.page} of {data.meta.totalPages}
      </div>

      {/* Doctor cards */}
      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          className="border p-4 rounded-lg shadow-sm flex items-start gap-4"
        >
          <img
            src={doctor.profilePhoto}
            alt={doctor.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h2 className="font-bold text-lg">{doctor.name}</h2>
            <p className="text-sm text-gray-500">{doctor.designation}</p>
            <p className="text-sm">{doctor.currentWorkingPlace}</p>
            <p className="text-sm">Experience: {doctor.experience} years</p>
            <p className="text-sm">Fee: ৳{doctor.appointmentFee}</p>

            <div className="flex gap-2 mt-2 flex-wrap">
              {doctor.specialties.map((s) => (
                <span
                  key={s.specialtyId}
                  className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs"
                >
                  {s.specialties.title}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DoctorList;
