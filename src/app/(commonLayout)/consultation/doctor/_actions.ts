"use server"

import { httpClient } from "@/lib/axios/httpClient"


interface Doctor {
  id: string;
  name: string;
  email: string;
  profilePhoto: string;
  address: string;
  contactNumber: string;
  averageRating: number;
  registrationNumber: string;
  experience: number;
  gender: string;
  appointmentFee: number;
  qualification: string;
  currentWorkingPlace: string;
  designation: string;
  specialties: {
    doctorId: string;
    specialtyId: string;
    specialties: {
      id: string;
      title: string;
      icon: string | null;
    };
  }[];
}



export const getDoctors = async () => {
    const doctors = await httpClient.get<Doctor[]>('/doctors')
    return doctors
}