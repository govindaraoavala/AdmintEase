# Test Cases: AdmintEase Platform

Below is an exhaustive list of manual and functional test cases designed to ensure the reliability, security, and usability of the AdmintEase platform.

## Test Suite 1: Authentication & RBAC (Role-Based Access Control)
| Test ID | Scenario | Steps to Execute | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-1.1** | Successful Admin Registration | 1. Navigate to `/signup`<br>2. Fill all valid details.<br>3. Submit. | Account created. Redirected to Dashboard. JWT stored. |
| **TC-1.2** | Registration Field Validation | 1. Leave "School Name" empty and submit. | Red highlight and error message appears. Submission prevented. |
| **TC-1.3** | Successful Login | 1. Enter valid email/password on `/login`. | Authenticates successfully. JWT and Role cached locally. |
| **TC-1.4** | Invalid Login Attempt | 1. Enter incorrect password on `/login`. | Displays "Invalid credentials" error banner. Access denied. |
| **TC-1.5** | RBAC - Admin Access | 1. Login with an `ADMIN` account. | Sidebar displays ALL tabs (Payments, Campaigns, Leads, etc.). |
| **TC-1.6** | RBAC - Counselor Restrictions | 1. Login with a `COUNSELOR` account. | Sidebar hides restricted tabs (Payments, Campaigns, Settings). |

## Test Suite 2: Digital Admission Form
| Test ID | Scenario | Steps to Execute | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-2.1** | Step 1 Progression Blocked | 1. Go to `/admission-form`<br>2. Click "Next" immediately. | Error banner shows. Missing fields (Name, Class) highlight in red. |
| **TC-2.2** | Step 1 Validation Pass | 1. Fill Name, DOB, Gender, Class.<br>2. Click "Next". | Form smoothly transitions to Step 2 (Parent Info). |
| **TC-2.3** | Conditional Parent Phone | 1. On Step 2, leave both Father and Mother phone blank. | Error forces at least one phone number to be provided. |
| **TC-2.4** | End-to-End Submission | 1. Complete all 4 steps.<br>2. Click "Submit & Pay Fee". | API call is made. UI transitions to the Success/Payment state. |

## Test Suite 3: WhatsApp Campaign Creation
| Test ID | Scenario | Steps to Execute | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-3.1** | Campaign Validation | 1. Go to `/campaigns`.<br>2. Leave "Campaign Name" blank. | Input highlights in red. Cannot proceed to next step. |
| **TC-3.2** | Dynamic Message Variables | 1. On Step 2, click the `{{parent_name}}` chip. | Text is inserted. Live Preview updates to show mock name (Ramesh). |
| **TC-3.3** | Campaign Payload Verification | 1. Fill all steps and click "Launch Campaign". | Backend `POST /api/v1/campaigns` receives exact payload. Success screen shown. |

## Test Suite 4: Appointment Booking
| Test ID | Scenario | Steps to Execute | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-4.1** | Parent Details Validation | 1. Go to `/book-appointment`.<br>2. Leave Parent Name blank.<br>3. Select a slot and Confirm. | Red highlight on "Parent Name". Submission blocked. |
| **TC-4.2** | Date & Time Validation | 1. Fill names but do NOT select a Date/Time. | Red highlight on Calendar/Slots section. Submission blocked. |
| **TC-4.3** | Blocked Slots Prevention | 1. Attempt to click a grey "Booked" slot. | Button is disabled. Selection fails. |
| **TC-4.4** | Successful Booking | 1. Fill all details and select an available slot.<br>2. Click "Confirm". | Backend API is called. Success UI renders the chosen date/time. |

## Test Suite 5: Lead Management & Integrations
| Test ID | Scenario | Steps to Execute | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-5.1** | CSV Upload API Integration | 1. Go to Leads dashboard.<br>2. Click "Upload CSV" and select a valid file. | File is sent as `multipart/form-data`. UI triggers a reload to fetch new leads. |
| **TC-5.2** | Status Filtering | 1. Use the "Filter" dropdown to select "NEW". | Table updates instantly to only show leads with the "NEW" status. |
| **TC-5.3** | Search Functionality | 1. Type a parent's name in the Search bar. | Client-side filtering instantly reduces table rows to match. |
| **TC-5.4** | Lead Deletion | 1. Click the Red Trash Icon on a lead. | Prompts for confirmation. API deletes lead. Table updates automatically. |

## Test Suite 6: Backend Architecture Reliability
| Test ID | Scenario | Steps to Execute | Expected Result |
| :--- | :--- | :--- | :--- |
| **TC-6.1** | Appointment DTO Serialization | 1. Make a `GET /api/v1/appointments/today` request using Postman. | Response returns clean JSON without `HibernateLazyInitializer` proxy errors. |
| **TC-6.2** | JWT Expiration | 1. Use an expired JWT token to make an API request. | Backend strictly returns `401 Unauthorized`. |
