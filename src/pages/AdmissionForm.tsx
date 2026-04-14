import { useState } from 'react';
import { ChevronLeft, ChevronRight, Upload, CheckCircle, Camera } from 'lucide-react';
import './AdmissionForm.css';

const STEPS = ['Student Info', 'Parent Info', 'Previous School', 'Documents'];
const CLASSES = ['LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const DOCS = [
  { id: 'aadhaar', label: 'Aadhaar Card', icon: '🪪' },
  { id: 'birth',   label: 'Birth Certificate', icon: '📄' },
  { id: 'photo',   label: 'Student Photo', icon: '📷' },
  { id: 'tc',      label: 'Transfer Certificate', icon: '📋' },
];

export default function AdmissionForm() {
  const [step, setStep] = useState(0);
  const [uploads, setUploads] = useState<Record<string, string>>({});

  const progress = ((step + 1) / STEPS.length) * 100;

  const fakeUpload = (docId: string) => {
    setUploads(u => ({ ...u, [docId]: `${docId}_document.pdf` }));
  };

  return (
    <div className="form-outer">
      <div className="phone-frame">
        {/* School header */}
        <div className="mobile-school-header">
          <div className="mobile-school-logo">SV</div>
          <div>
            <div className="mobile-school-name">Sri Vidya School</div>
            <div className="mobile-school-sub">Admission Form 2025–26</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mobile-progress-wrap">
          <div className="mobile-progress-bar">
            <div className="mobile-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="mobile-progress-label">Step {step + 1} of {STEPS.length}: {STEPS[step]}</div>
        </div>

        {/* Steps */}
        <div className="mobile-steps-indicator">
          {STEPS.map((s, i) => (
            <div key={s} className={`mobile-step-dot ${i < step ? 'done' : i === step ? 'active' : ''}`} />
          ))}
        </div>

        {/* Form content */}
        <div className="mobile-form-content">

          {/* Step 1 – Student Info */}
          {step === 0 && (
            <div className="mobile-step fade-in">
              <h2 className="mobile-step-title">Student Information</h2>
              <div className="mobile-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="student-name">Full Name</label>
                  <input id="student-name" className="form-input" placeholder="Student's full name" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="student-dob">Date of Birth</label>
                  <input id="student-dob" type="date" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <div className="radio-group">
                    {['Male', 'Female', 'Other'].map(g => (
                      <label key={g} className="radio-option">
                        <input type="radio" name="gender" value={g} id={`gender-${g}`} />
                        <span className="radio-label">{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="blood-group">Blood Group</label>
                  <select id="blood-group" className="form-select">
                    <option value="">Select blood group</option>
                    {BLOOD_GROUPS.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="class-applying">Class Applying For</label>
                  <select id="class-applying" className="form-select">
                    <option value="">Select class</option>
                    {CLASSES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 – Parent Info */}
          {step === 1 && (
            <div className="mobile-step fade-in">
              <h2 className="mobile-step-title">Parent Information</h2>
              <div className="mobile-fields">
                <div className="parent-section-label">Father's Details</div>
                <div className="form-group">
                  <label className="form-label" htmlFor="father-name">Father's Name</label>
                  <input id="father-name" className="form-input" placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="father-phone">Phone Number</label>
                  <input id="father-phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="father-occ">Occupation</label>
                  <input id="father-occ" className="form-input" placeholder="e.g. Engineer" />
                </div>
                <div className="parent-section-label" style={{ marginTop: 4 }}>Mother's Details</div>
                <div className="form-group">
                  <label className="form-label" htmlFor="mother-name">Mother's Name</label>
                  <input id="mother-name" className="form-input" placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="mother-phone">Phone Number</label>
                  <input id="mother-phone" type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="mother-occ">Occupation</label>
                  <input id="mother-occ" className="form-input" placeholder="e.g. Teacher" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="home-address">Home Address</label>
                  <textarea id="home-address" className="form-input" rows={3} placeholder="Full residential address" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="pincode">Pincode</label>
                  <input id="pincode" type="text" className="form-input" placeholder="560034" maxLength={6} />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 – Previous School */}
          {step === 2 && (
            <div className="mobile-step fade-in">
              <h2 className="mobile-step-title">Previous School</h2>
              <div className="mobile-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="prev-school">Previous School Name</label>
                  <input id="prev-school" className="form-input" placeholder="e.g. National Public School" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="prev-class">Previous Class</label>
                  <select id="prev-class" className="form-select">
                    <option value="">Select class</option>
                    {CLASSES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reason-change">Reason for Change</label>
                  <textarea id="reason-change" className="form-input" rows={4} placeholder="Please mention the reason for change of school..." />
                </div>
                <div className="first-time-note">
                  <input type="checkbox" id="first-admission" />
                  <label htmlFor="first-admission" className="first-time-label">This is the child's first school admission</label>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 – Documents */}
          {step === 3 && (
            <div className="mobile-step fade-in">
              <h2 className="mobile-step-title">Upload Documents</h2>
              <p className="mobile-step-desc">Please upload clear photos or scanned copies.</p>
              <div className="doc-upload-grid">
                {DOCS.map(doc => {
                  const uploaded = !!uploads[doc.id];
                  return (
                    <div key={doc.id} className={`doc-upload-card ${uploaded ? 'uploaded' : ''}`}>
                      <div className="doc-icon">{doc.icon}</div>
                      <div className="doc-label">{doc.label}</div>
                      {uploaded ? (
                        <div className="doc-uploaded-state">
                          <CheckCircle size={18} className="doc-check" />
                          <span className="doc-filename">{uploads[doc.id]}</span>
                        </div>
                      ) : (
                        <div className="doc-upload-actions">
                          <button className="doc-upload-btn" onClick={() => fakeUpload(doc.id)} id={`upload-${doc.id}`}>
                            <Upload size={14} /> Upload
                          </button>
                          <button className="doc-camera-btn" id={`camera-${doc.id}`}>
                            <Camera size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Navigation buttons */}
        <div className="mobile-nav-bar">
          <button
            className="mobile-nav-btn back"
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
            id="admission-back-btn"
          >
            <ChevronLeft size={18} /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              className="mobile-nav-btn next"
              onClick={() => setStep(s => s + 1)}
              id="admission-next-btn"
            >
              Next <ChevronRight size={18} />
            </button>
          ) : (
            <button className="mobile-nav-btn submit" id="admission-submit-btn">
              Submit & Pay Fee
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
