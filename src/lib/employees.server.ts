import pRA_1005 from "@/assets/employee_RA_1005.jpg.asset.json";
import pRA_1115 from "@/assets/employee_RA_1115.jpg.asset.json";
import pRA_1007 from "@/assets/employee_RA_1007.jpg.asset.json";
import pRA_1032 from "@/assets/employee_RA_1032.jpg.asset.json";
import pRA_1121 from "@/assets/employee_RA_1121.jpg.asset.json";
import pRA_1013 from "@/assets/employee_RA_1013.jpg.asset.json";
import pRA_1028 from "@/assets/employee_RA_1028.jpg.asset.json";
import pRA_1081 from "@/assets/employee_RA_1081.jpg.asset.json";
import pRA_1125 from "@/assets/employee_RA_1125.jpg.asset.json";
import pRA_1056 from "@/assets/employee_RA_1056.jpg.asset.json";
import pRA_1068 from "@/assets/employee_RA_1068.jpg.asset.json";
import pRA_1092 from "@/assets/employee_RA_1092.jpg.asset.json";

export type Employee = {
  id: string;
  name: string;
  title: string;
  department: string;
  office: string;
  issued: string;
  dob: string;
  phone: string;
  validUntil: string;
  photo: string;
};

// Source: the employee Google Sheet supplied by Ray Advertising.
const EMPLOYEES: Employee[] = [
  { id: "RA-1005", dob: "1999-11-07", phone: "+880 1743-365254", name: "Shovo Das", title: "Branch Manager", department: "Management", office: "Virtual Office", issued: "2026-09-30", validUntil: "2036-09-29", photo: pRA_1005.url },
  { id: "RA-1115", dob: "1992-08-25", phone: "+880 1737-204565", name: "Touhidur Rahman", title: "Accountant", department: "Finance", office: "Virtual Office", issued: "2024-04-23", validUntil: "2034-04-22", photo: pRA_1115.url },
  { id: "RA-1007", dob: "1994-12-28", phone: "+880 1737-600336", name: "Shuvo Chandra Sarkar", title: "Director Affiliate Coordinator", department: "Affiliate Network", office: "Virtual Office", issued: "2026-10-13", validUntil: "2036-10-12", photo: pRA_1007.url },
  { id: "RA-1032", dob: "2005-03-11", phone: "+880 1307-764886", name: "Badhon Kumer Das", title: "Affiliate Coordinator", department: "Affiliate Network", office: "Virtual Office", issued: "2026-06-28", validUntil: "2036-06-27", photo: pRA_1032.url },
  { id: "RA-1121", dob: "2007-05-13", phone: "+880 1346-864110", name: "Mithon Das", title: "Affiliate Manager", department: "Affiliate Network", office: "Virtual Office", issued: "2023-04-10", validUntil: "2028-04-09", photo: pRA_1121.url },
  { id: "RA-1013", dob: "1997-05-25", phone: "+880 1990-709752", name: "Monirul Islam Akash", title: "Full Stack Developer", department: "Technology", office: "Virtual Office", issued: "2026-06-23", validUntil: "2036-06-22", photo: pRA_1013.url },
  { id: "RA-1028", dob: "1999-03-28", phone: "+880 1766-468180", name: "Khalid Bin Shafiq", title: "API Developer", department: "Technology", office: "Virtual Office", issued: "2023-08-28", validUntil: "2028-08-27", photo: pRA_1028.url },
  { id: "RA-1081", dob: "1998-06-12", phone: "+880 1701-865902", name: "Md Nahiduzzaman Khan", title: "Affiliate Manager", department: "Affiliate Network", office: "Virtual Office", issued: "2023-08-30", validUntil: "2033-08-29", photo: pRA_1081.url },
  { id: "RA-1125", dob: "1990-03-01", phone: "+880 1751-310184", name: "Sanjit Kumar Das", title: "Affiliate Manager", department: "Affiliate Network", office: "Virtual Office", issued: "2026-02-14", validUntil: "2036-02-13", photo: pRA_1125.url },
  { id: "RA-1056", dob: "2000-09-26", phone: "+880 1843-375490", name: "Amit Kumar Saha", title: "QA Agent", department: "Quality Assurance", office: "Virtual Office", issued: "2023-07-25", validUntil: "2028-07-24", photo: pRA_1056.url },
  { id: "RA-1068", dob: "1998-05-26", phone: "+880 1731-809575", name: "Syed Abi Anas", title: "QA Agent", department: "Quality Assurance", office: "Virtual Office", issued: "2026-11-17", validUntil: "2036-11-16", photo: pRA_1068.url },
  { id: "RA-1092", dob: "2006-09-20", phone: "+880 1540-705956", name: "Tejo Kumar Saha", title: "QA Agent", department: "Quality Assurance", office: "Virtual Office", issued: "2023-05-30", validUntil: "2028-05-29", photo: pRA_1092.url },
];

export function findEmployee(id: string): Employee | null {
  const key = id.trim().toUpperCase();
  return EMPLOYEES.find((e) => e.id === key) ?? null;
}
