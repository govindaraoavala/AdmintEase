# Product Requirements Document (PRD): AdmintEase

## 1. Product Vision & Goal
**AdmintEase** is an end-to-end B2B SaaS platform designed to automate and streamline the school admission process. The platform empowers school administrators to launch targeted WhatsApp campaigns, capture parent leads, facilitate digital admission forms, schedule campus visits, and collect fee payments seamlessly.

## 2. Target Audience
- **School Administrators / Principals:** Oversee the entire admission pipeline, monitor revenue, and manage staff.
- **Admission Counselors:** Engage with leads, manage appointments, and track conversion statuses.
- **Parents (End-Users):** Receive WhatsApp updates, fill out digital forms, book school visits, and pay admission fees securely.

## 3. Core Features & Requirements

### 3.1. Authentication & Onboarding
- **REQ-1:** School Admins must be able to register a new school account.
- **REQ-2:** The system must support role-based access control (Admin vs. Counselor).
- **REQ-3:** Secure JWT-based login for all staff members.

### 3.2. Lead Management (CRM)
- **REQ-4:** Ability to upload leads in bulk via CSV.
- **REQ-5:** Admins can assign specific leads to admission counselors.
- **REQ-6:** Visual dashboard to track lead status (e.g., Contacted, Form Submitted, Paid).

### 3.3. WhatsApp Campaign Automation
- **REQ-7:** UI to create and schedule WhatsApp outreach campaigns.
- **REQ-8:** Ability to select target audiences based on pincodes or specific lead lists.
- **REQ-9:** Message template management with dynamic variables (e.g., `{{parent_name}}`).

### 3.4. Digital Admission Form
- **REQ-10:** Dynamic, multi-step digital admission form accessible via unique links sent in campaigns.
- **REQ-11:** Capture Student Info, Parent Info, Previous School Details, and Document Uploads.
- **REQ-12:** Strict frontend validation to ensure data integrity before backend submission.

### 3.5. Appointment Booking
- **REQ-13:** Parents can book a campus visit by selecting a date and available time slot.
- **REQ-14:** Form captures the parent's contact details to associate the booking with the CRM.

### 3.6. Payment Processing
- **REQ-15:** Integrated Razorpay gateway to process admission and registration fees.
- **REQ-16:** Analytics dashboard to visualize monthly collection trends, successful, pending, and refunded transactions.

## 4. Technical Architecture
- **Frontend:** React.js, Vite, TypeScript, Vanilla CSS (Responsive Mobile-First UI).
- **Backend:** Java 21, Spring Boot 3.5.0, Spring Security (JWT).
- **Database:** PostgreSQL (Hibernate/JPA).
- **Integrations:** Razorpay (Payments), WhatsApp Business API (Messaging), AWS S3 (Document Storage).

## 5. Current Implementation Gap Analysis
*(To be addressed in the implementation phase)*
- **Gap 1:** The frontend Lead Management page (`Leads.tsx`) relies on static mock data and lacks a working CSV upload interface connected to `POST /api/v1/leads/upload`.
- **Gap 2:** The backend `AppointmentController` suffers from a serialization bug (Hibernate Proxy error) requiring DTO implementation.
- **Gap 3:** Role-Based Access Control (RBAC) UI elements are missing (Counselors shouldn't see Payment Analytics).
