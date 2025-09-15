import React, { forwardRef } from 'react';
import { ServiceCategory } from '../types';

const serviceCategories: ServiceCategory[] = [
  { 
    name: ' Hospitals', 
    videoId: 'fPcK291VlTI',
    heading: ' ',
 points : [
  (<><b>Doctor Appointment Booking via WhatsApp</b> - Patients can book appointments directly through WhatsApp, without waiting on long reception calls.</>),
  (<><b>Real-Time Schedule Updates</b> - Doctors’ schedules update in real time → no double booking, smoother OP flow.</>),
  (<><b>Digital Prescription</b> - With one click, doctors issue prescriptions securely.</>),
  (<><b>Instant e-Rx Delivery</b> - Patients receive the e-Rx on WhatsApp or Email, and it’s instantly visible to the hospital pharmacy and laboratory.</>),
  (<><b>Seamless Payments</b> - Patients can settle bills through UPI, QR, or cards directly from their phones.</>),
  (<><b>Faster Discharge</b> - This reduces crowding at the billing counter and speeds up discharge for inpatients.</>),
  (<><b>Automated Care Reminders</b> - After consultation or discharge, Zea CRM sends tailored reminders and care instructions to patients/caretakers (e.g., pill reminders, exercise reminders, recovery tracking).</>),
  (<><b>Continuity of Care</b> - Ensures continuity of care, improves recovery compliance, and strengthens doctor–patient trust.</>),
  (<><b>Centralized Patient Records</b> - Every patient’s history, prescriptions, lab results, and discharge summaries are stored digitally in one place.</>),
  (<><b>Quick Access for Doctors</b> - Doctors can instantly access past medical data during OP or IP care → saves time and reduces errors.</>)
]
  },
  { 
    name: 'Clinics', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
    points: [
  (<><b>Doctor Appointment Booking via WhatsApp</b> - Patients book directly on WhatsApp → no long reception calls, no waiting lines. Real-time updates avoid double bookings and keep OP flow smooth.</>),
  (<><b>Digital Prescription Sharing</b> - Doctors issue prescriptions in one click. Patients receive them instantly on WhatsApp/Email → no lost paper slips, no repeated explanations.</>),
  (<><b>Smart Queue Management</b> - Patients get digital tokens after booking. Doctors see who’s next → no crowding in small clinic waiting areas.</>),
  (<><b>Automated Follow-Up Reminders</b> - Zea CRM reminds patients of review dates. Ensures continuity of care, reduces no-shows, and builds stronger doctor–patient trust.</>),
  (<><b>Seamless Payment Collection</b> - Patients pay consultation fees through UPI/QR directly from their phone. No cash handling, faster checkout, and transparent clinic accounts.</>)
]

  },
  { 
    name: 'Laboratories', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
    points: [
  (<><b>Test Booking via WhatsApp</b> - Patients can book lab tests directly on WhatsApp → no long waiting at the counter. Slots are updated in real time → avoids crowding and confusion.</>),
  (<><b>Digital Test Orders from Doctors</b> - Doctors send lab test requests instantly through Zea CRM. Patients walk in with a digital order → no lost slips, no miscommunication.</>),
  (<><b>Smart Report Delivery</b> - Lab results are auto-delivered to patients via WhatsApp/Email. Doctors also get instant access → faster diagnosis and treatment decisions.</>),
  (<><b>Automated Follow-Up Testing Reminders</b> - Patients get reminders for repeat/monitoring tests (e.g., sugar, thyroid, cholesterol). Improves regular check-ups and builds patient loyalty.</>),
  (<><b>Integrated Payments & Billing</b> - Patients pay via UPI, QR, or cards at the lab. No long billing queues, smooth checkout, and instant receipts.</>)
]

  },
  { 
    name: 'Equipment Suppliers', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
    points: [
  (<><b>Smart Order Management</b> - Hospitals/clinics order via WhatsApp/Email → orders flow directly into CRM. No lost enquiries, no messy spreadsheets.</>),
  (<><b>Real-Time Stock Updates</b> - CRM shows live inventory → prevents overselling or stockouts.</>),
  (<><b>Integrated Payments & Invoicing</b> - Clients pay via UPI/QR link instantly. CRM auto-generates invoices → faster cash cycle.</>),
  (<><b>Automated Follow-ups</b> - Automated WhatsApp/Email follow-ups for maintenance contracts or reorders. Keeps customers buying again & again.</>),
  (<><b>Sales Analytics Dashboard</b> - CRM tracks best-selling equipment & client purchase trends. Helps plan inventory smarter and forecast demand.</>)
]

  },
  { 
    name: 'Pharma Suppliers & Retailers', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
    points: [
  (<><b>Digital Ordering & Refills</b> - Doctors, hospitals, and patients place refill orders directly via WhatsApp. No endless phone calls → faster service.</>),
  (<><b>Smart Prescription Integration</b> - e-Rx from doctors flows directly into pharmacy CRM. Reduces errors, improves efficiency.</>),
  (<><b>Integrated Payments</b> - Payment link via WhatsApp → instant collection. No more waiting at counters.</>),
  (<><b>Automated Refill Reminders</b> - Patients get WhatsApp/SMS reminders when meds are about to run out. Improves patient adherence & repeat sales.</>),
  (<><b>Loyalty & Engagement Programs</b> - CRM sends discount offers, festival deals, or health tips. Builds stronger customer loyalty & drives more sales.</>)
]

  },

    { 
    name: 'Wellness Centers ', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
  points: [
  (<><b>Wellness Session Booking via WhatsApp</b> - Patients/clients can book yoga, physiotherapy, or counseling sessions directly on WhatsApp. No waiting at reception, schedules auto-update in real time.</>),
  (<><b>Personalized Care Plans</b> - Doctors/therapists can share diet charts, exercise routines, or lifestyle plans digitally. Patients receive them instantly on WhatsApp/Email → no lost papers.</>),
  (<><b>Automated Reminders & Motivation</b> - Zea CRM sends pill reminders, therapy follow-up alerts, or motivational health tips. Keeps patients engaged and consistent with their wellness journey.</>),
  (<><b>Digital Progress Tracking</b> - Weight, BP, sugar, or fitness goals are recorded in one place. Doctors and patients can track improvements over time → boosts patient confidence.</>),
  (<><b>Seamless Payment & Package Management</b> - Patients can pay for single sessions or wellness packages via UPI/QR. Transparent billing and easy renewals encourage repeat visits.</>)
]


  },
      { 
    name: 'Ambulance Services', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
 points: [
  (<><b>AutoRescue – Smart Ambulance Dispatch</b> - Automates ambulance booking & dispatch in real time. Example: Family calls at midnight, operator is busy → call missed → ambulance delayed. Automation: WhatsApp/IVR answers instantly → CRM auto-assigns nearest driver via GPS → family gets live tracking + ETA. Result: No missed calls, faster dispatch, lives saved.</>),
  (<><b>Auto-Hospital Handover Report</b> - Creates a digital handover note before the patient reaches the ER. Example: Paramedic collects vitals (BP, SpO₂, ECG) inside the ambulance. Automation: Data syncs with hospital ER dashboard instantly → doctors are ready before arrival. Result: Zero time wasted in emergencies → faster treatment, higher survival rates.</>),
  (<><b>Smart Payment & Billing</b> - Enables instant digital payment for ambulance services. Example: Family struggles to arrange cash at 2 AM. Automation: CRM generates QR/UPI link on WhatsApp → payment completed on the spot. Result: No cash issues, smooth financial process, trust in service.</>),
  (<><b>Driver Performance & Route Optimization</b> - Tracks ambulance speed, routes, and response time. Example: Driver takes longer route due to traffic → patient reaches hospital late. Automation: CRM suggests fastest route via GPS + monitors driver performance. Result: Faster patient arrival, better accountability, improved service ratings.</>),
  (<><b>Post-Emergency Patient Care Coordination</b> - Ensures patients get follow-up care after ambulance use. Example: Accident victim discharged from hospital but misses follow-up visit. Automation: CRM sends reminders for check-ups, physio, or specialist care via WhatsApp/SMS. Result: Better recovery, higher patient trust, stronger hospital-ambulance partnership.</>)
]


  },
     { 
    name: 'Medical Waste Management', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
 points: [
  (<><b>Digital Waste Tracking → ZEA BioTrack</b> - Example: A hospital doubts if biomedical waste is really disposed safely. Automation: Each bag gets a QR code → driver scans → CRM tracks pickup → transport → disposal. Proof sent instantly. Result: Transparent disposal, no disputes, audit-ready records.</>),
  (<><b>Proof of Pickup → ZEA ProofScan</b> - Example: A clinic argues: “Your truck never came yesterday!” → no evidence. Automation: Driver snaps a photo at pickup → CRM stamps date, time & GPS → proof shared with the client. Result: No disputes, higher trust, faster payments.</>)
]


  },
    { 
    name: 'Staff Onboarding Automation', 
    videoId: 'Ig39tkv28Mc',
    heading: '',
points: [
  (<><b>ZEA MedStart</b> - Example: Junior doctor joins → doesn’t know hospital’s reporting format. Automation: App guides through admission, discharge, and lab request SOPs. Result: Doctor adjusts in 2 days instead of 2 weeks.</>),
  (<><b>ZEA CarePath</b> - Example: New nurse struggles with ward duties → medication errors. Automation: App shows step-by-step duty guide + reminders (“Ward 2 → BP check at 10 AM”). Result: No missed duties, smoother patient care.</>),
  (<><b>ZEA HospGuide</b> - Example: Admin staff joins → confused about billing system & waste segregation. Automation: App explains hospital policies, CRM tracks completion. Result: Compliance-ready staff from day one.</>)
]


  },
  
  
];

interface WhoYouAreProps {
  onCategoryClick: (category: ServiceCategory) => void;
}


const WhoYouAre = forwardRef<HTMLDivElement, WhoYouAreProps>(({ onCategoryClick }, ref) => {
  return (
    <section ref={ref} className="py-20 px-4 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
          Who You <span className="text-[#fbbf24]">Are</span>
        </h2>
        <p className="text-gray-400 mb-12">Tailored CRM solutions for businesses of all sizes and sectors.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {serviceCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => onCategoryClick(category)}
              className="group relative w-full h-[70px] flex items-center justify-center p-4 bg-gray-900 border border-gray-700 rounded-xl overflow-hidden
                         transition-all duration-300 hover:border-[#fbbf24] hover:scale-105 hover:shadow-lg hover:shadow-[#fbbf24]/20"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 opacity-80 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 text-base md:text-lg font-bold text-white transition-colors group-hover:text-[#fbbf24]">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
});

WhoYouAre.displayName = 'WhoYouAre';

export default WhoYouAre;