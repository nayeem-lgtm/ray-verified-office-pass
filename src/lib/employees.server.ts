import nayeemPhoto from "@/assets/employee_nayeem_ahmad.jpg.asset.json";
import sarahPhoto from "@/assets/employee_sarah_mitchell.jpg.asset.json";
import arifPhoto from "@/assets/employee_arif_hossain.jpg.asset.json";
import emilyPhoto from "@/assets/employee_emily_carter.jpg.asset.json";

export type Employee = {
  id: string;
  name: string;
  title: string;
  department: string;
  office: string;
  joined: string;
  validUntil: string;
  photo: string;
};

// Sample records until the real employee list is supplied.
const EMPLOYEES: Employee[] = [
  { id: "RAY-1001", name: "Nayeem Ahmad", title: "Media Buying Manager", department: "Media Buying", office: "Virtual · Redding, CA", joined: "2022-03-14", validUntil: "2027-12-31", photo: nayeemPhoto.url },
  { id: "RAY-1002", name: "Sarah Mitchell", title: "Affiliate Manager", department: "Affiliate Network", office: "Virtual · Redding, CA", joined: "2021-07-01", validUntil: "2027-12-31", photo: sarahPhoto.url },
  { id: "RAY-1003", name: "Arif Hossain", title: "Lead Generation Specialist", department: "Lead Generation", office: "Virtual · Dhaka", joined: "2023-01-09", validUntil: "2027-12-31", photo: arifPhoto.url },
  { id: "RAY-1004", name: "Emily Carter", title: "Pay Per Call Analyst", department: "Pay Per Call", office: "Virtual · Las Vegas, NV", joined: "2024-05-20", validUntil: "2027-12-31", photo: emilyPhoto.url },
];

export function findEmployee(id: string): Employee | null {
  const key = id.trim().toUpperCase();
  return EMPLOYEES.find((e) => e.id === key) ?? null;
}
