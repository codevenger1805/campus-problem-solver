/**
 * Campus AI demo knowledge base.
 *
 * Static, curated, human-reviewed information about student support topics at
 * the demo institution ("Northfield University"). The AI never answers from
 * memory: every answer is grounded in these entries (or explicitly says the
 * information is unavailable). Dates/values below are DEMO data — swap this
 * file for the real student-support handbook when going live.
 */

export type KnowledgeStep = {
  title: string;
  description: string;
};

export type KnowledgeDocument = {
  name: string;
  purpose: string;
};

export type KnowledgeEntry = {
  id: string;
  category: string;
  title: string;
  keywords: string[];
  summary: string;
  steps: KnowledgeStep[];
  documents: KnowledgeDocument[];
  department: string;
  contact: string;
  source: string;
  deadline?: string; // ISO date (yyyy-mm-dd)
};

export const INSTITUTION = "Northfield University";
export const KNOWLEDGE_DISCLAIMER =
  "Demo knowledge base for Northfield University. Dates, fees and rules shown are illustrative.";

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // ------------------------------------------------------------------
  // EXAMS
  // ------------------------------------------------------------------
  {
    id: "exam-hall-ticket",
    category: "Exams",
    title: "Getting your exam hall ticket",
    keywords: [
      "hall ticket",
      "admit card",
      "admit",
      "exam card",
      "download",
      "examination card",
      "center",
      "exams",
      "exam",
    ],
    summary:
      "Hall tickets are released on the student portal 10 days before the first exam and must be downloaded and printed before appearing.",
    steps: [
      {
        title: "Log in to the student portal",
        description:
          "Go to portal.northfield.edu and sign in with your student credentials.",
      },
      {
        title: "Open the Examinations section",
        description:
          "Find 'Hall Ticket' under the Examinations menu — it becomes available 10 days before the first scheduled exam.",
      },
      {
        title: "Verify your details",
        description:
          "Check name, roll number, photo and exam schedule. Report mismatches to the Controller of Examinations immediately.",
      },
      {
        title: "Download and print two copies",
        description:
          "Print on A4 paper. Carry one copy to every exam; keep the second as a spare.",
      },
    ],
    documents: [
      { name: "Student ID card", purpose: "Identity verification at the exam hall" },
      { name: "Printed hall ticket", purpose: "Required for entry to the exam hall" },
    ],
    department: "Controller of Examinations",
    contact: "exams@northfield.edu | Exam Cell, Admin Block, Room 12",
    source: "Examinations Handbook 2026, Northfield University",
    deadline: "2026-11-14",
  },
  {
    id: "exam-clash",
    category: "Exams",
    title: "Two exams scheduled on the same day",
    keywords: [
      "clash",
      "same day",
      "overlap",
      "timetable conflict",
      "conflict",
      "two exams",
      "simultaneous",
    ],
    summary:
      "If two of your exams fall on the same date and time, the Controller of Examinations reschedules one paper — you must apply within 3 days of the timetable being published.",
    steps: [
      {
        title: "Check the published timetable carefully",
        description:
          "Compare your course timetable with the exam timetable for the current semester.",
      },
      {
        title: "Submit a clash application within 3 days",
        description:
          "Fill the 'Exam Clash Application' form in the Examinations section of the portal and submit it within 3 working days of timetable release.",
      },
      {
        title: "Attach your timetable proof",
        description:
          "Upload the published timetable showing both papers on the same day — no other documents are needed.",
      },
      {
        title: "Check the revised timetable",
        description:
          "The rescheduled paper appears on the portal within 5 working days. Download your hall ticket again after the update.",
      },
    ],
    documents: [
      { name: "Published exam timetable", purpose: "Proof of the scheduling clash" },
    ],
    department: "Controller of Examinations",
    contact: "exams@northfield.edu | Exam Cell, Admin Block, Room 12",
    source: "Examinations Handbook 2026, Northfield University",
  },
  {
    id: "backlog-reappear",
    category: "Exams",
    title: "Backlog / reappear exams",
    keywords: [
      "backlog",
      "arrear",
      "reappear",
      "supplementary",
      "failed",
      "failed exam",
      "improvement",
      "retake",
    ],
    summary:
      "Students with backlog papers register for the reappear exam through the portal during the announced window; registration closes 3 weeks before the exam.",
    steps: [
      {
        title: "Wait for the reappear registration window",
        description:
          "The window opens 6 weeks before the reappear exam and closes 3 weeks before the exam date.",
      },
      {
        title: "Register on the portal",
        description:
          "Select each backlog subject under 'Reappear Registration' and confirm the list of papers.",
      },
      {
        title: "Pay the per-paper fee",
        description:
          "Fee per backlog paper is shown on the payment screen; pay online and save the receipt.",
      },
      {
        title: "Download the updated hall ticket",
        description:
          "Reappear candidates get a separate hall ticket listing only their backlog papers.",
      },
    ],
    documents: [
      { name: "Previous semester marksheet", purpose: "Identify the backlog paper codes" },
      { name: "Fee payment receipt", purpose: "Proof of reappear registration" },
    ],
    department: "Controller of Examinations",
    contact: "exams@northfield.edu | Exam Cell, Admin Block, Room 12",
    source: "Examinations Handbook 2026, Northfield University",
    deadline: "2026-11-21",
  },

  // ------------------------------------------------------------------
  // ATTENDANCE
  // ------------------------------------------------------------------
  {
    id: "attendance-shortage",
    category: "Attendance",
    title: "Attendance below the 75% requirement",
    keywords: [
      "attendance",
      "shortage",
      "75",
      "75%",
      "below",
      "low attendance",
      "short",
      "detention",
      "condone",
      "condonation",
    ],
    summary:
      "Attendance is counted per course. If you fall below 75%, the department issues a warning; you can apply for condonation only with genuine, documented reasons.",
    steps: [
      {
        title: "Check your attendance on the portal",
        description:
          "Attendance is updated daily under 'Attendance' on the student portal.",
      },
      {
        title: "Meet your course instructor",
        description:
          "If you are near 75%, speak to the instructor — they can confirm whether you are at risk in their course.",
      },
      {
        title: "Submit a condonation application if eligible",
        description:
          "Apply through the department office with supporting evidence within 2 weeks of the warning being issued. Condonation is not automatic.",
      },
      {
        title: "Track attendance weekly until exams",
        description:
          "Recoverable shortage depends on remaining classes; keep checking your percentage until the exam eligibility list is published.",
      },
    ],
    documents: [
      { name: "Medical certificates", purpose: "Documented medical absence (if any)" },
      { name: "Approved leave applications", purpose: "Evidence for condonation request" },
    ],
    department: "Department Academic Office",
    contact: "academics@northfield.edu | Respective department office",
    source: "Academic Regulations 2026, Northfield University",
  },
  {
    id: "medical-leave",
    category: "Attendance",
    title: "Medical leave and absence reporting",
    keywords: [
      "medical",
      "sick",
      "illness",
      "hospital",
      "doctor",
      "leave",
      "absence",
      "excuse",
    ],
    summary:
      "Absence due to illness must be reported within 3 days and supported by a medical certificate; longer absences need a formal leave application.",
    steps: [
      {
        title: "Inform your course instructors",
        description:
          "Email each instructor within 3 days of the absence, stating the expected duration.",
      },
      {
        title: "Submit the medical certificate",
        description:
          "Submit a certificate from a registered practitioner to the department office within 7 days of returning.",
      },
      {
        title: "Apply for formal leave if absence exceeds 7 days",
        description:
          "Use the Leave Application form on the portal with the medical certificate attached.",
      },
    ],
    documents: [
      { name: "Medical certificate", purpose: "Proof of illness for absence records" },
    ],
    department: "Department Academic Office",
    contact: "academics@northfield.edu | Respective department office",
    source: "Academic Regulations 2026, Northfield University",
  },
  {
    id: "attendance-correction",
    category: "Attendance",
    title: "Attendance record correction",
    keywords: [
      "attendance correction",
      "wrong attendance",
      "incorrect",
      "missing attendance",
      "not marked",
      "record error",
    ],
    summary:
      "If attendance was not marked for a class you attended, request a correction within 2 weeks of the date — corrections after that window are not considered.",
    steps: [
      {
        title: "Confirm the class on your attendance log",
        description:
          "Check the portal and note the exact date and course where attendance is missing or wrong.",
      },
      {
        title: "Email the course instructor",
        description:
          "Send the correction request with the date and your roll number within 2 weeks of the class.",
      },
      {
        title: "Verify the fix on the portal",
        description:
          "Approved corrections appear within 5 working days; re-check your percentage after approval.",
      },
    ],
    documents: [
      { name: "None required", purpose: "Instructor verification is sufficient" },
    ],
    department: "Department Academic Office",
    contact: "academics@northfield.edu | Respective department office",
    source: "Academic Regulations 2026, Northfield University",
  },

  // ------------------------------------------------------------------
  // CERTIFICATES
  // ------------------------------------------------------------------
  {
    id: "bonafide-certificate",
    category: "Certificates",
    title: "Bonafide (student status) certificate",
    keywords: [
      "bonafide",
      "bonafide certificate",
      "student certificate",
      "enrollment certificate",
      "status certificate",
    ],
    summary:
      "Bonafide certificates confirm your current enrollment and are issued by the Registrar's Office within 2 working days for a small fee.",
    steps: [
      {
        title: "Raise the request on the portal",
        description:
          "Choose 'Certificates → Bonafide' and confirm your name, roll number and purpose.",
      },
      {
        title: "Pay the certificate fee",
        description:
          "The fee is payable online at the time of request; the receipt is your reference.",
      },
      {
        title: "Collect or download the certificate",
        description:
          "Certificates are ready within 2 working days — collect at the Registrar counter or download a digitally signed copy from the portal.",
      },
    ],
    documents: [
      { name: "Student ID card", purpose: "Identity verification at collection" },
      { name: "Fee payment receipt", purpose: "Reference for the certificate" },
    ],
    department: "Registrar's Office",
    contact: "registrar@northfield.edu | Admin Block, Ground Floor",
    source: "Registrar's Office Handbook 2026, Northfield University",
  },
  {
    id: "transcript",
    category: "Certificates",
    title: "Transcript of records",
    keywords: [
      "transcript",
      "transcripts",
      "grade sheet",
      "marksheet",
      "semester marks",
      "grade card",
      "marks card",
    ],
    summary:
      "Official transcripts list all semesters completed and are issued within 7–10 working days of application.",
    steps: [
      {
        title: "Apply for the transcript on the portal",
        description:
          "Select 'Certificates → Transcript' and choose how many copies you need.",
      },
      {
        title: "Pay the per-copy fee",
        description:
          "The fee per transcript copy is shown on the payment screen; online payment confirms the order.",
      },
      {
        title: "Collect the sealed copies",
        description:
          "Transcripts are signed, sealed and ready within 7–10 working days at the Registrar counter.",
      },
    ],
    documents: [
      { name: "Student ID card", purpose: "Identity verification at collection" },
      { name: "Fee payment receipt", purpose: "Reference for the transcript order" },
    ],
    department: "Registrar's Office",
    contact: "registrar@northfield.edu | Admin Block, Ground Floor",
    source: "Registrar's Office Handbook 2026, Northfield University",
  },
  {
    id: "provisional-degree",
    category: "Certificates",
    title: "Provisional degree certificate",
    keywords: [
      "provisional",
      "degree certificate",
      "convocation",
      "provisional degree",
      "completion certificate",
    ],
    summary:
      "Final-year students can obtain a provisional degree certificate after results are declared, while the convocation degree is being processed.",
    steps: [
      {
        title: "Wait for final semester results",
        description:
          "Provisional certificates become available only after the final result is declared on the portal.",
      },
      {
        title: "Apply on the portal",
        description:
          "Select 'Certificates → Provisional Degree' and verify your programme and roll number.",
      },
      {
        title: "Pay the fee and collect",
        description:
          "Pay online; the certificate is issued within 5 working days at the Registrar counter.",
      },
    ],
    documents: [
      { name: "Final marksheet", purpose: "Proof of programme completion" },
      { name: "Student ID card", purpose: "Identity verification" },
    ],
    department: "Registrar's Office",
    contact: "registrar@northfield.edu | Admin Block, Ground Floor",
    source: "Registrar's Office Handbook 2026, Northfield University",
  },

  // ------------------------------------------------------------------
  // SCHOLARSHIPS
  // ------------------------------------------------------------------
  {
    id: "merit-scholarship",
    category: "Scholarships",
    title: "Merit scholarship application",
    keywords: [
      "scholarship",
      "merit",
      "merit scholarship",
      "apply",
      "application",
      "financial aid",
      "stipend",
    ],
    summary:
      "Merit scholarships are awarded on previous-year results; applications open in September and close on October 15.",
    steps: [
      {
        title: "Check your eligibility",
        description:
          "Top 10% of the previous year's batch by CGPA are eligible; scholarship cell confirms eligibility on the portal.",
      },
      {
        title: "Apply before October 15",
        description:
          "Submit the application under 'Scholarships → Merit' on the portal before the deadline.",
      },
      {
        title: "Upload supporting documents",
        description:
          "Attach your previous-year marksheet and, if applying for the income-linked variant, the family income certificate.",
      },
      {
        title: "Track disbursement",
        description:
          "Approved scholarships are credited to the student's registered bank account by end of January.",
      },
    ],
    documents: [
      { name: "Previous year marksheet", purpose: "Proof of academic performance" },
      { name: "Family income certificate", purpose: "Required only for income-linked variants" },
      { name: "Bank account details", purpose: "For stipend disbursement" },
    ],
    department: "Scholarship Cell",
    contact: "scholarships@northfield.edu | Student Services Block, Room 4",
    source: "Scholarship Guidelines 2026, Northfield University",
    deadline: "2026-10-15",
  },
  {
    id: "national-scholarship",
    category: "Scholarships",
    title: "National scholarship portal registration",
    keywords: [
      "national",
      "government",
      "portal",
      "nsp",
      "central",
      "state scholarship",
      "nsp registration",
    ],
    summary:
      "Government scholarships are applied for through the National Scholarship Portal; the Scholarship Cell verifies and forwards applications.",
    steps: [
      {
        title: "Create your NSP account",
        description:
          "Register on the National Scholarship Portal with your details and bank account linked to Aadhaar.",
      },
      {
        title: "Apply for the matching scheme",
        description:
          "Select the scheme applicable to your category (merit, minority, disability, etc.) and fill the application.",
      },
      {
        title: "Submit to the institution for verification",
        description:
          "The Scholarship Cell verifies your application on the portal — carry your original documents to the cell once.",
      },
      {
        title: "Track approval status",
        description:
          "Approval and disbursement happen on the NSP; the cell only verifies, it does not disburse.",
      },
    ],
    documents: [
      { name: "Aadhaar-linked bank account proof", purpose: "NSP account setup" },
      { name: "Category certificate", purpose: "If applying under a reserved scheme" },
      { name: "Income certificate", purpose: "Required by most NSP schemes" },
    ],
    department: "Scholarship Cell",
    contact: "scholarships@northfield.edu | Student Services Block, Room 4",
    source: "National Scholarship Portal guidelines + Scholarship Cell, 2026",
  },
  {
    id: "scholarship-renewal",
    category: "Scholarships",
    title: "Scholarship renewal / continuation",
    keywords: [
      "renewal",
      "continuation",
      "renew",
      "continue scholarship",
      "next year",
      "renewal form",
    ],
    summary:
      "Renewals require a fresh application each year with the latest marksheet; renewals open at the same time as new applications.",
    steps: [
      {
        title: "Apply for renewal in the same window",
        description:
          "Renewal and new applications share the September–October 15 window on the portal.",
      },
      {
        title: "Upload the new marksheet",
        description:
          "Renewal eligibility needs your latest year's results — upload them even if unchanged.",
      },
      {
        title: "Confirm the same bank account",
        description:
          "Keep the registered bank account unchanged, or update it with the Scholarship Cell before the deadline.",
      },
    ],
    documents: [
      { name: "Latest year marksheet", purpose: "Proof of continued eligibility" },
    ],
    department: "Scholarship Cell",
    contact: "scholarships@northfield.edu | Student Services Block, Room 4",
    source: "Scholarship Guidelines 2026, Northfield University",
    deadline: "2026-10-15",
  },

  // ------------------------------------------------------------------
  // LIBRARY
  // ------------------------------------------------------------------
  {
    id: "library-card",
    category: "Library",
    title: "Library membership and borrowing card",
    keywords: [
      "library",
      "library card",
      "membership",
      "borrow",
      "issue books",
      "library membership",
      "new student",
    ],
    summary:
      "Library membership is issued on joining and lets you borrow up to 6 books for 14 days each; the card is issued within 2 working days.",
    steps: [
      {
        title: "Submit the library enrolment form",
        description:
          "New students are enrolled automatically at admission; others can apply at the library front desk.",
      },
      {
        title: "Collect your library card",
        description:
          "Cards are issued within 2 working days at the issue counter with your photo.",
      },
      {
        title: "Understand the borrowing rules",
        description:
          "Up to 6 books, 14 days each; reference books and journals are for in-library use only.",
      },
    ],
    documents: [
      { name: "Student ID card", purpose: "Enrolment verification" },
      { name: "Passport-size photo", purpose: "Printed on the library card" },
    ],
    department: "Central Library",
    contact: "library@northfield.edu | Central Library, First Floor",
    source: "Library Rules 2026, Northfield University",
  },
  {
    id: "book-renewal",
    category: "Library",
    title: "Renewing borrowed books online",
    keywords: [
      "renew",
      "renewal",
      "extend",
      "due date",
      "fine",
      "late return",
      "renew book",
    ],
    summary:
      "Borrowed books can be renewed online twice, as long as no other student has reserved them; fines apply beyond the due date.",
    steps: [
      {
        title: "Log in to the library catalogue",
        description:
          "Use your student credentials on the library portal (library.northfield.edu).",
      },
      {
        title: "Renew under 'My Loans'",
        description:
          "Renew each book up to two times for another 14 days; renewal is blocked if the book is reserved by someone else.",
      },
      {
        title: "Return or pay the fine if overdue",
        description:
          "Fines accrue daily beyond the due date and must be cleared before the next semester's borrowing.",
      },
    ],
    documents: [{ name: "None required", purpose: "Renewal is fully online" }],
    department: "Central Library",
    contact: "library@northfield.edu | Central Library, First Floor",
    source: "Library Rules 2026, Northfield University",
  },
  {
    id: "lost-book",
    category: "Library",
    title: "Lost or damaged library book",
    keywords: [
      "lost book",
      "lost",
      "damaged",
      "damage",
      "replace",
      "fine book",
      "missing book",
    ],
    summary:
      "Report lost books immediately; you can either replace the copy or pay the replacement cost, plus processing, and the fine is waived if reported within 7 days.",
    steps: [
      {
        title: "Report the loss at the issue counter",
        description:
          "Report within 7 days of the due date to avoid accumulating daily fines.",
      },
      {
        title: "Choose replace or pay",
        description:
          "Bring a new copy of the same edition, or pay the replacement cost plus a processing fee.",
      },
      {
        title: "Get the clearance letter",
        description:
          "Once settled, the library issues a no-dues clearance for your records.",
      },
    ],
    documents: [
      { name: "Replacement copy (same edition)", purpose: "Alternative to paying replacement cost" },
    ],
    department: "Central Library",
    contact: "library@northfield.edu | Central Library, First Floor",
    source: "Library Rules 2026, Northfield University",
  },

  // ------------------------------------------------------------------
  // HOSTEL
  // ------------------------------------------------------------------
  {
    id: "hostel-application",
    category: "Hostel",
    title: "Hostel allotment application",
    keywords: [
      "hostel",
      "hostel application",
      "allotment",
      "apply hostel",
      "accommodation",
      "room allotment",
      "hostel admission",
    ],
    summary:
      "Hostel applications open in July for the new academic year; allotments follow a merit-cum-distance policy.",
    steps: [
      {
        title: "Apply during the hostel window",
        description:
          "Applications open in July on the portal under 'Hostel → Allotment'.",
      },
      {
        title: "Choose your preferences",
        description:
          "Rank your preferences for hostel blocks and room types; choices can be edited until the window closes.",
      },
      {
        title: "Pay the allotment fee",
        description:
          "Pay the hostel fee for the first semester when the allotment is confirmed.",
      },
      {
        title: "Check in at the hostel office",
        description:
          "Collect your room keys and mess card from the hostel office on the check-in date.",
      },
    ],
    documents: [
      { name: "Student ID card", purpose: "Hostel enrolment" },
      { name: "Parent/guardian consent form", purpose: "Required for first-year students" },
      { name: "Fee payment receipt", purpose: "Confirmation of allotment" },
    ],
    department: "Hostel Office",
    contact: "hostel@northfield.edu | Hostel Block A, Ground Floor",
    source: "Hostel Manual 2026, Northfield University",
    deadline: "2026-09-05",
  },
  {
    id: "hostel-maintenance",
    category: "Hostel",
    title: "Reporting hostel maintenance issues",
    keywords: [
      "hostel issue",
      "maintenance",
      "repair",
      "plumbing",
      "electric",
      "broken",
      "complaint",
      "room issue",
    ],
    summary:
      "Maintenance complaints are logged on the portal and are typically resolved within 3 working days, with urgent issues (water, power, safety) same-day.",
    steps: [
      {
        title: "Log the complaint on the portal",
        description:
          "Under 'Hostel → Maintenance', select the block and room and describe the issue.",
      },
      {
        title: "Mark urgency correctly",
        description:
          "Water, power and safety issues are marked urgent and get same-day attention.",
      },
      {
        title: "Track the ticket",
        description:
          "Each complaint gets a ticket number; routine issues are resolved within 3 working days.",
      },
    ],
    documents: [{ name: "None required", purpose: "Complaints are logged online" }],
    department: "Hostel Office",
    contact: "hostel@northfield.edu | Hostel Block A, Ground Floor",
    source: "Hostel Manual 2026, Northfield University",
  },
  {
    id: "hostel-room-change",
    category: "Hostel",
    title: "Hostel room change request",
    keywords: [
      "room change",
      "change room",
      "shift",
      "transfer room",
      "roommate",
      "hostel room",
    ],
    summary:
      "Room changes are considered once per semester on a first-come basis, subject to availability; the request window closes 2 weeks after the semester starts.",
    steps: [
      {
        title: "Apply within the first 2 weeks",
        description:
          "Submit the room change request under 'Hostel → Room Change' within 2 weeks of semester start.",
      },
      {
        title: "State the reason",
        description:
          "Provide the reason (medical, interpersonal, etc.) — requests are reviewed by the hostel warden.",
      },
      {
        title: "Move after approval",
        description:
          "Approved changes are processed within a week; coordinate the move with the hostel office.",
      },
    ],
    documents: [
      { name: "Medical certificate", purpose: "Only if the reason is medical" },
    ],
    department: "Hostel Office",
    contact: "hostel@northfield.edu | Hostel Block A, Ground Floor",
    source: "Hostel Manual 2026, Northfield University",
  },

  // ------------------------------------------------------------------
  // PLACEMENTS
  // ------------------------------------------------------------------
  {
    id: "placement-registration",
    category: "Placements",
    title: "Placement registration",
    keywords: [
      "placement",
      "placements",
      "register",
      "registration",
      "campus placement",
      "jobs",
      "training placement",
      "tnp",
    ],
    summary:
      "Final-year students must register with the Training & Placement Cell to appear for campus drives; registration opens at the start of the final year.",
    steps: [
      {
        title: "Register on the placement portal",
        description:
          "Complete your profile under 'Placements → Registration' at the start of the final year.",
      },
      {
        title: "Upload your resume and documents",
        description:
          "Upload the final resume, marksheets and ID proof; keep them updated before every drive.",
      },
      {
        title: "Attend the pre-placement talks",
        description:
          "Eligibility for drives requires attending the pre-placement briefing for each company.",
      },
    ],
    documents: [
      { name: "Resume (PDF)", purpose: "Shared with recruiters" },
      { name: "All semester marksheets", purpose: "Eligibility verification" },
      { name: "Student ID card", purpose: "Registration verification" },
    ],
    department: "Training & Placement Cell",
    contact: "placements@northfield.edu | Placement Block, First Floor",
    source: "Placement Brochure 2026, Northfield University",
    deadline: "2026-09-30",
  },
  {
    id: "resume-review",
    category: "Placements",
    title: "Resume review and mock interviews",
    keywords: [
      "resume",
      "cv",
      "review",
      "mock interview",
      "mock",
      "interview prep",
      "career help",
      "resume feedback",
    ],
    summary:
      "The Placement Cell reviews resumes and runs mock interviews weekly — book a slot on the placement portal.",
    steps: [
      {
        title: "Book a resume review slot",
        description:
          "Slots open every Monday under 'Placements → Career Services'.",
      },
      {
        title: "Upload your draft",
        description:
          "Upload the current resume 24 hours before the slot; you get written feedback plus a 20-minute session.",
      },
      {
        title: "Book a mock interview",
        description:
          "Mock interviews mirror actual company rounds and include a debrief with the recruiter panel.",
      },
    ],
    documents: [
      { name: "Resume draft", purpose: "Reviewed in the session" },
    ],
    department: "Training & Placement Cell",
    contact: "placements@northfield.edu | Placement Block, First Floor",
    source: "Placement Brochure 2026, Northfield University",
  },
  {
    id: "placement-eligibility",
    category: "Placements",
    title: "Placement eligibility and backlogs",
    keywords: [
      "eligibility",
      "eligible",
      "backlog placement",
      "cgpa",
      "criteria",
      "company eligibility",
      "not eligible",
    ],
    summary:
      "Eligibility varies by company, but the common baseline is no active backlogs and a minimum CGPA published per drive.",
    steps: [
      {
        title: "Check the drive's eligibility criteria",
        description:
          "Each company drive lists its own CGPA and backlog rules on the placement portal.",
      },
      {
        title: "Clear backlogs before the drive",
        description:
          "Most companies require no active backlogs; clear pending papers in the reappear window.",
      },
      {
        title: "Ask the cell if you're borderline",
        description:
          "If your CGPA or backlog situation is borderline, the Placement Cell can confirm eligibility before you apply.",
      },
    ],
    documents: [
      { name: "Latest marksheet", purpose: "Confirm CGPA against criteria" },
    ],
    department: "Training & Placement Cell",
    contact: "placements@northfield.edu | Placement Block, First Floor",
    source: "Placement Brochure 2026, Northfield University",
  },

  // ------------------------------------------------------------------
  // STUDENT SERVICES
  // ------------------------------------------------------------------
  {
    id: "student-id-card",
    category: "Student Services",
    title: "New or replacement student ID card",
    keywords: [
      "id card",
      "identity card",
      "replacement id",
      "lost id",
      "student id",
      "new id",
    ],
    summary:
      "ID cards are issued at admission; replacements cost a small fee and are ready within 3 working days.",
    steps: [
      {
        title: "Apply under 'Student Services → ID Card'",
        description:
          "Request a new or replacement card on the portal with a current photo.",
      },
      {
        title: "Pay the replacement fee",
        description:
          "The replacement fee is paid online; first cards at admission are free.",
      },
      {
        title: "Collect the card",
        description:
          "Cards are ready within 3 working days at the Student Affairs counter.",
      },
    ],
    documents: [
      { name: "Passport-size photo", purpose: "Printed on the ID card" },
      { name: "Fee payment receipt", purpose: "For replacements" },
    ],
    department: "Student Affairs Office",
    contact: "studentaffairs@northfield.edu | Student Services Block",
    source: "Student Services Guide 2026, Northfield University",
  },
  {
    id: "fee-payment",
    category: "Student Services",
    title: "Semester fee payment and instalments",
    keywords: [
      "fee",
      "fees",
      "payment",
      "tuition",
      "installment",
      "instalment",
      "late fee",
      "semester fee",
    ],
    summary:
      "Semester fees are due by the last day of the registration week; late payment attracts a fine, and instalment options are available for tuition above a threshold.",
    steps: [
      {
        title: "Check the fee schedule on the portal",
        description:
          "Your fee breakdown is under 'Finance → Fee Statement' at the start of each semester.",
      },
      {
        title: "Pay before the registration deadline",
        description:
          "Pay online before the deadline to avoid the late fine and registration hold.",
      },
      {
        title: "Opt for instalments if applicable",
        description:
          "Tuition above the threshold can be split into two instalments — opt in before the deadline.",
      },
    ],
    documents: [
      { name: "Fee payment receipt", purpose: "Proof for registration and records" },
    ],
    department: "Accounts Office",
    contact: "accounts@northfield.edu | Admin Block, First Floor",
    source: "Finance Regulations 2026, Northfield University",
    deadline: "2026-09-30",
  },
  {
    id: "grievance",
    category: "Student Services",
    title: "Academic grievance redressal",
    keywords: [
      "grievance",
      "complaint",
      "redressal",
      "unfair",
      "harassment",
      "issue with staff",
      "raise complaint",
      "ombuds",
    ],
    summary:
      "Grievances are filed through the Student Grievance Cell, acknowledged within 3 working days, and resolved within 3 weeks.",
    steps: [
      {
        title: "File the grievance on the portal",
        description:
          "Under 'Student Services → Grievance', describe the issue with dates and any evidence.",
      },
      {
        title: "Get an acknowledgement",
        description:
          "The cell acknowledges the grievance within 3 working days with a reference number.",
      },
      {
        title: "Track the resolution",
        description:
          "Most grievances are resolved within 3 weeks; you can escalate to the Dean of Students if needed.",
      },
    ],
    documents: [
      { name: "Supporting evidence", purpose: "Emails, documents or statements relevant to the issue" },
    ],
    department: "Student Grievance Cell",
    contact: "grievance@northfield.edu | Student Services Block, Room 7",
    source: "Grievance Redressal Policy 2026, Northfield University",
  },
];

export const KB_CATEGORIES = [
  "Exams",
  "Attendance",
  "Certificates",
  "Scholarships",
  "Library",
  "Hostel",
  "Placements",
  "Student Services",
] as const;
