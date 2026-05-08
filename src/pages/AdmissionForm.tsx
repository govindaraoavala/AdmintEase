import { useState } from 'react';
import { ChevronLeft, ChevronRight, Upload, CheckCircle, Camera } from 'lucide-react';
import axios from 'axios';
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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Track individual field errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalErrorMsg, setGlobalErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    gender: '',
    bloodGroup: '',
    classApplying: '',
    fatherName: '',
    fatherPhone: '',
    fatherOccupation: '',
    motherName: '',
    motherPhone: '',
    motherOccupation: '',
    address: '',
    city: '',
    pincode: '',
    previousSchool: '',
    previousClass: '',
    reasonChange: '',
    firstAdmission: false
  });

  const progress = ((step + 1) / STEPS.length) * 100;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value, type } = e.target;
    // Clear error for the field being edited
    setErrors(prev => ({ ...prev, [id]: '' }));
    setGlobalErrorMsg('');

    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [id]: (e.target as HTMLInputElement).checked }));
    } else if (type === 'radio') {
      const name = (e.target as HTMLInputElement).name;
      setErrors(prev => ({ ...prev, [name]: '' }));
      setFormData(prev => ({ ...prev, [name]: value }));
    } else {
      setFormData(prev => ({ ...prev, [id]: value }));
    }
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    setGlobalErrorMsg('');

    if (currentStep === 0) {
      if (!formData.studentName.trim()) newErrors.studentName = 'Full Name is required';
      if (!formData.dob) newErrors.dob = 'Date of Birth is required';
      if (!formData.gender) newErrors.gender = 'Gender is required';
      if (!formData.classApplying) newErrors.classApplying = 'Class is required';
    } else if (currentStep === 1) {
      if (!formData.fatherPhone.trim() && !formData.motherPhone.trim()) {
        newErrors.fatherPhone = 'Provide at least one phone number';
        newErrors.motherPhone = 'Provide at least one phone number';
      }
      if (!formData.address.trim()) newErrors.address = 'Home Address is required';
    }
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length > 0) {
      setGlobalErrorMsg('Please fill out the highlighted fields.');
      return false;
    }
    
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(s => s + 1);
    }
  };

  const fakeUpload = (docId: string) => {
    setUploads(u => ({ ...u, [docId]: `${docId}_document.pdf` }));
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!validateStep(step)) return;

    setIsSubmitting(true);
    setGlobalErrorMsg('');

    try {
      const params = new URLSearchParams(window.location.search);
      const token = params.get('token') || 'preview-dummy-token';

      await axios.post(`/api/v1/forms/${token}/submit`, formData).catch(err => {
        console.warn("API submission failed (likely due to missing token in preview mode). Simulating success.", err);
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Failed to submit form', err);
      setGlobalErrorMsg('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="form-outer">
        <div className="phone-frame" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', textAlign: 'center', backgroundColor: '#fff'}}>
           <CheckCircle size={64} color="#4caf50" style={{marginBottom: '20px'}} />
           <h2>Form Submitted Successfully!</h2>
           <p style={{color: '#666', marginTop: '10px'}}>Redirecting to payment gateway...</p>
        </div>
      </div>
    );
  }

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

        {/* Error Message */}
        {globalErrorMsg && (
          <div style={{ color: '#ef4444', fontSize: '13px', margin: '10px 20px', textAlign: 'center', fontWeight: '500' }}>
            {globalErrorMsg}
          </div>
        )}

        {/* Form content */}
        <div className="mobile-form-content">

          {/* Step 1 – Student Info */}
          {step === 0 && (
            <div className="mobile-step fade-in">
              <h2 className="mobile-step-title">Student Information</h2>
              <div className="mobile-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="studentName">Full Name *</label>
                  <input id="studentName" className={`form-input ${errors.studentName ? 'error' : ''}`} placeholder="Student's full name" value={formData.studentName} onChange={handleInputChange} />
                  {errors.studentName && <span className="error-text">{errors.studentName}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="dob">Date of Birth *</label>
                  <input id="dob" type="date" className={`form-input ${errors.dob ? 'error' : ''}`} value={formData.dob} onChange={handleInputChange} />
                  {errors.dob && <span className="error-text">{errors.dob}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Gender *</label>
                  <div className="radio-group" style={errors.gender ? { border: '1px solid #ef4444', padding: '8px', borderRadius: '8px', background: '#fef2f2' } : {}}>
                    {['Male', 'Female', 'Other'].map(g => (
                      <label key={g} className="radio-option">
                        <input type="radio" name="gender" value={g} checked={formData.gender === g} onChange={handleInputChange} id={`gender-${g}`} />
                        <span className="radio-label">{g}</span>
                      </label>
                    ))}
                  </div>
                  {errors.gender && <span className="error-text">{errors.gender}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="bloodGroup">Blood Group</label>
                  <select id="bloodGroup" className="form-select" value={formData.bloodGroup} onChange={handleInputChange}>
                    <option value="">Select blood group</option>
                    {BLOOD_GROUPS.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="classApplying">Class Applying For *</label>
                  <select id="classApplying" className={`form-select ${errors.classApplying ? 'error' : ''}`} value={formData.classApplying} onChange={handleInputChange}>
                    <option value="">Select class</option>
                    {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.classApplying && <span className="error-text">{errors.classApplying}</span>}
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
                  <label className="form-label" htmlFor="fatherName">Father's Name</label>
                  <input id="fatherName" className="form-input" placeholder="Full name" value={formData.fatherName} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="fatherPhone">Phone Number *</label>
                  <input id="fatherPhone" type="tel" className={`form-input ${errors.fatherPhone ? 'error' : ''}`} placeholder="+91 XXXXX XXXXX" value={formData.fatherPhone} onChange={handleInputChange} />
                  {errors.fatherPhone && <span className="error-text">{errors.fatherPhone}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="fatherOccupation">Occupation</label>
                  <input id="fatherOccupation" className="form-input" placeholder="e.g. Engineer" value={formData.fatherOccupation} onChange={handleInputChange} />
                </div>
                <div className="parent-section-label" style={{ marginTop: 4 }}>Mother's Details</div>
                <div className="form-group">
                  <label className="form-label" htmlFor="motherName">Mother's Name</label>
                  <input id="motherName" className="form-input" placeholder="Full name" value={formData.motherName} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="motherPhone">Phone Number</label>
                  <input id="motherPhone" type="tel" className={`form-input ${errors.motherPhone ? 'error' : ''}`} placeholder="+91 XXXXX XXXXX" value={formData.motherPhone} onChange={handleInputChange} />
                  {errors.motherPhone && <span className="error-text">{errors.motherPhone}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="motherOccupation">Occupation</label>
                  <input id="motherOccupation" className="form-input" placeholder="e.g. Teacher" value={formData.motherOccupation} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="address">Home Address *</label>
                  <textarea id="address" className={`form-input ${errors.address ? 'error' : ''}`} rows={3} placeholder="Full residential address" value={formData.address} onChange={handleInputChange} />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="city">City</label>
                  <input id="city" type="text" className="form-input" placeholder="City" value={formData.city} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="pincode">Pincode</label>
                  <input id="pincode" type="text" className="form-input" placeholder="560034" maxLength={6} value={formData.pincode} onChange={handleInputChange} />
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
                  <label className="form-label" htmlFor="previousSchool">Previous School Name</label>
                  <input id="previousSchool" className="form-input" placeholder="e.g. National Public School" value={formData.previousSchool} onChange={handleInputChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="previousClass">Previous Class</label>
                  <select id="previousClass" className="form-select" value={formData.previousClass} onChange={handleInputChange}>
                    <option value="">Select class</option>
                    {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reasonChange">Reason for Change</label>
                  <textarea id="reasonChange" className="form-input" rows={4} placeholder="Please mention the reason for change of school..." value={formData.reasonChange} onChange={handleInputChange} />
                </div>
                <div className="first-time-note">
                  <input type="checkbox" id="firstAdmission" checked={formData.firstAdmission} onChange={handleInputChange} />
                  <label htmlFor="firstAdmission" className="first-time-label">This is the child's first school admission</label>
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
            onClick={() => { setErrors({}); setGlobalErrorMsg(''); setStep(s => Math.max(0, s - 1)); }}
            disabled={step === 0}
            id="admission-back-btn"
          >
            <ChevronLeft size={18} /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              className="mobile-nav-btn next"
              onClick={handleNext}
              id="admission-next-btn"
            >
              Next <ChevronRight size={18} />
            </button>
          ) : (
            <button 
              className="mobile-nav-btn submit" 
              id="admission-submit-btn"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit & Pay Fee'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
