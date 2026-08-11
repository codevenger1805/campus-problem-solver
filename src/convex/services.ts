import { query } from "./_generated/server";

export type CampusService = {
  id: string;
  name: string;
  category: "Academic" | "Administrative" | "Campus" | "Career";
  description: string;
  location: string;
  contact: string;
  hours: string;
  tags: string[];
};

/**
 * Searchable directory of student services. Demo data for Northfield
 * University — replace with the real campus directory when going live.
 */
export const SERVICES: CampusService[] = [
  {
    id: "svc-exam-cell",
    name: "Examination Cell",
    category: "Academic",
    description:
      "Hall tickets, exam schedules, clash applications, reappear registration and result queries.",
    location: "Admin Block, Room 12",
    contact: "exams@northfield.edu | +91 44 2222 3312",
    hours: "Mon–Fri, 9:30 AM – 5:00 PM",
    tags: ["exams", "hall ticket", "results", "backlog", "reappear"],
  },
  {
    id: "svc-academic-office",
    name: "Department Academic Offices",
    category: "Academic",
    description:
      "Attendance records, condonation, medical leave, course registration and academic advisement.",
    location: "Respective department buildings",
    contact: "academics@northfield.edu",
    hours: "Mon–Fri, 9:30 AM – 4:30 PM",
    tags: ["attendance", "leave", "condonation", "registration", "courses"],
  },
  {
    id: "svc-registrar",
    name: "Registrar's Office",
    category: "Administrative",
    description:
      "Bonafide certificates, transcripts, provisional degrees, name/roll corrections and verification services.",
    location: "Admin Block, Ground Floor",
    contact: "registrar@northfield.edu | +91 44 2222 3301",
    hours: "Mon–Fri, 10:00 AM – 4:30 PM",
    tags: ["certificates", "bonafide", "transcript", "degree", "documents"],
  },
  {
    id: "svc-accounts",
    name: "Accounts Office",
    category: "Administrative",
    description:
      "Semester fee payment, instalments, fee receipts, refunds and financial clearances.",
    location: "Admin Block, First Floor",
    contact: "accounts@northfield.edu | +91 44 2222 3340",
    hours: "Mon–Fri, 10:00 AM – 4:00 PM",
    tags: ["fees", "payment", "instalments", "receipt", "refund"],
  },
  {
    id: "svc-scholarship-cell",
    name: "Scholarship Cell",
    category: "Administrative",
    description:
      "Merit and need-based scholarships, NSP applications, renewals and disbursement queries.",
    location: "Student Services Block, Room 4",
    contact: "scholarships@northfield.edu | +91 44 2222 3351",
    hours: "Mon–Fri, 10:00 AM – 5:00 PM",
    tags: ["scholarship", "financial aid", "nsp", "stipend", "renewal"],
  },
  {
    id: "svc-central-library",
    name: "Central Library",
    category: "Campus",
    description:
      "Book borrowing and renewals, reading halls, digital resources and lost-book settlement.",
    location: "Central Library, First Floor",
    contact: "library@northfield.edu | +91 44 2222 3360",
    hours: "Mon–Sat, 8:00 AM – 10:00 PM",
    tags: ["library", "books", "borrow", "renew", "journals", "study"],
  },
  {
    id: "svc-hostel-office",
    name: "Hostel Office",
    category: "Campus",
    description:
      "Hostel allotments, room changes, maintenance complaints, mess and security issues.",
    location: "Hostel Block A, Ground Floor",
    contact: "hostel@northfield.edu | +91 44 2222 3370",
    hours: "Mon–Sat, 9:00 AM – 6:00 PM",
    tags: ["hostel", "room", "mess", "maintenance", "accommodation"],
  },
  {
    id: "svc-student-affairs",
    name: "Student Affairs Office",
    category: "Administrative",
    description:
      "Student ID cards, conduct matters, student clubs, events and welfare support.",
    location: "Student Services Block",
    contact: "studentaffairs@northfield.edu | +91 44 2222 3380",
    hours: "Mon–Fri, 9:30 AM – 5:00 PM",
    tags: ["id card", "clubs", "events", "conduct", "welfare"],
  },
  {
    id: "svc-tnp",
    name: "Training & Placement Cell",
    category: "Career",
    description:
      "Placement registration, company drives, resume reviews, mock interviews and career counselling.",
    location: "Placement Block, First Floor",
    contact: "placements@northfield.edu | +91 44 2222 3390",
    hours: "Mon–Fri, 9:30 AM – 5:30 PM",
    tags: ["placement", "jobs", "internship", "resume", "interview", "career"],
  },
  {
    id: "svc-grievance-cell",
    name: "Student Grievance Cell",
    category: "Administrative",
    description:
      "Formal complaints and appeals — academic, administrative or interpersonal — with tracked resolution.",
    location: "Student Services Block, Room 7",
    contact: "grievance@northfield.edu",
    hours: "Mon–Fri, 10:00 AM – 4:00 PM",
    tags: ["grievance", "complaint", "appeal", "redressal", "ombuds"],
  },
  {
    id: "svc-health-center",
    name: "Student Health Center",
    category: "Campus",
    description:
      "Outpatient care, medical certificates for leave, first aid and wellness counselling referrals.",
    location: "Campus Green, beside Hostel Block B",
    contact: "health@northfield.edu | +91 44 2222 3355",
    hours: "Mon–Sat, 8:30 AM – 6:00 PM",
    tags: ["health", "medical", "doctor", "sick", "certificate", "wellness"],
  },
  {
    id: "svc-career-counselling",
    name: "Career Counselling",
    category: "Career",
    description:
      "One-on-one career guidance, course-path planning, internship exploration and skill development.",
    location: "Placement Block, Room 3",
    contact: "careers@northfield.edu",
    hours: "By appointment, Mon–Fri",
    tags: ["career", "counselling", "internship", "skills", "guidance"],
  },
];

export const list = query({
  args: {},
  handler: async () => SERVICES,
});
