import { useState } from 'react';
import { ChevronRight, ChevronLeft, CheckCircle, SmartphoneIcon } from 'lucide-react';
import axios from 'axios';
import { api } from '../services/api';
import './CreateCampaign.css';

const VARIABLES = ['{{parent_name}}', '{{school_name}}', '{{form_link}}'];
const LANGUAGES = ['English', 'Kannada', 'Telugu', 'Tamil'];
const PINCODES  = ['560034', '560066', '560102', '560038', '560037', '560078', '560024', '560064'];

const steps = ['Campaign Details', 'WhatsApp Message', 'Select Leads', 'Schedule'];

export default function CreateCampaign() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [lang, setLang] = useState('English');
  const [pincodes, setPincodes] = useState<string[]>([]);
  const [message, setMessage] = useState(`Namaskara {{parent_name}} 🙏\n\nSri Vidya School admissions are open for 2025-26!\n\nFill the form here: {{form_link}}\n\nReply STOP to unsubscribe.`);
  const [leadMode, setLeadMode] = useState<'all' | 'specific'>('all');
  const [sendNow, setSendNow] = useState(true);
  const [schedDate, setSchedDate] = useState('');
  const [schedTime, setSchedTime] = useState('');

  // Validation
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalErrorMsg, setGlobalErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const addPincode = (code: string) => {
    if (!pincodes.includes(code)) setPincodes(p => [...p, code]);
  };
  const removePincode = (code: string) => setPincodes(p => p.filter(x => x !== code));

  const insertVar = (v: string) => {
    setErrors(prev => ({ ...prev, message: '' }));
    setMessage(m => m + ' ' + v);
  };

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    setGlobalErrorMsg('');

    if (currentStep === 0) {
      if (!name.trim()) newErrors.name = 'Campaign Name is required';
    } else if (currentStep === 1) {
      if (!message.trim()) newErrors.message = 'Message Template is required';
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

  const handleSubmit = async () => {
    if (!validateStep(step)) return;

    setIsSubmitting(true);
    setGlobalErrorMsg('');

    try {
      const payload = {
        name,
        messageTemplate: message,
        language: lang,
        targetPincodes: pincodes.join(','),
        waTemplateName: 'admission_drive' // Default dummy template name
      };

      const token = localStorage.getItem('token');
      const schoolId = api.getSchoolId();
      await axios.post(`/api/v1/campaigns?schoolId=${schoolId}`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Failed to launch campaign', err);
      setGlobalErrorMsg('Failed to launch campaign. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const charCount = message.length;
  const msgCount  = Math.ceil(charCount / 160) || 1;

  const previewMsg = message
    .replace('{{parent_name}}', 'Ramesh')
    .replace('{{school_name}}', 'Sri Vidya School')
    .replace('{{form_link}}', 'admitease.in/form/SV2025');

  if (isSubmitted) {
    return (
      <div className="campaign-page fade-in" style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div className="card campaign-step-card" style={{textAlign: 'center', padding: '40px', width: '100%', maxWidth: '500px'}}>
           <CheckCircle size={64} color="#4caf50" style={{marginBottom: '20px', margin: '0 auto'}} />
           <h2 style={{marginTop: '20px'}}>Campaign Launched Successfully!</h2>
           <p style={{color: '#666', marginTop: '10px'}}>Your WhatsApp messages have been queued for sending.</p>
           <button className="btn btn-primary" style={{marginTop: '20px'}} onClick={() => window.location.reload()}>Create Another Campaign</button>
        </div>
      </div>
    );
  }

  return (
    <div className="campaign-page fade-in">
      <div className="campaign-layout">
        {/* Main form */}
        <div className="campaign-form-col">
          <div className="page-header">
            <div>
              <h1 className="page-title">Create Campaign</h1>
              <p className="page-subtitle">WhatsApp Reach Campaign</p>
            </div>
          </div>

          {/* Steps indicator */}
          <div className="campaign-steps-bar">
            {steps.map((s, i) => (
              <div key={s} className="campaign-step-item">
                <div className={`campaign-step-dot ${i < step ? 'done' : i === step ? 'active' : ''}`}>
                  {i < step ? <CheckCircle size={14} /> : i + 1}
                </div>
                <span className={`campaign-step-label ${i === step ? 'active' : ''}`}>{s}</span>
                {i < steps.length - 1 && <div className={`campaign-step-line ${i < step ? 'done' : ''}`} />}
              </div>
            ))}
          </div>

          {/* Error Message */}
          {globalErrorMsg && (
            <div style={{ color: '#ef4444', fontSize: '14px', margin: '10px 0', textAlign: 'center', fontWeight: '500' }}>
              {globalErrorMsg}
            </div>
          )}

          {/* Step 1 */}
          {step === 0 && (
            <div className="card campaign-step-card fade-in">
              <h2 className="step-title">Campaign Details</h2>
              <div className="step-fields">
                <div className="form-group">
                  <label className="form-label" htmlFor="campaign-name">Campaign Name *</label>
                  <input 
                    id="campaign-name" 
                    className={`form-input ${errors.name ? 'error' : ''}`} 
                    style={errors.name ? {borderColor: '#ef4444', backgroundColor: '#fef2f2'} : {}}
                    placeholder="e.g. April 2025 Admission Drive" 
                    value={name} 
                    onChange={e => { setErrors(prev => ({ ...prev, name: '' })); setName(e.target.value); }} 
                  />
                  {errors.name && <span style={{color: '#ef4444', fontSize: '11px', marginTop: '4px'}}>{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Language</label>
                  <div className="lang-options">
                    {LANGUAGES.map(l => (
                      <button key={l} className={`lang-btn ${lang === l ? 'active' : ''}`} onClick={() => setLang(l)} type="button" id={`lang-${l}`}>{l}</button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Target Pincodes</label>
                  <div className="pincode-tags">
                    {pincodes.map(p => (
                      <span key={p} className="pincode-tag">
                        {p}
                        <button onClick={() => removePincode(p)} className="pincode-remove" type="button">×</button>
                      </span>
                    ))}
                    <select className="pincode-add-select" onChange={e => { addPincode(e.target.value); e.target.value = ''; }} value="" id="add-pincode-select">
                      <option value="">+ Add Pincode</option>
                      {PINCODES.filter(p => !pincodes.includes(p)).map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 1 && (
            <div className="card campaign-step-card fade-in">
              <h2 className="step-title">WhatsApp Message</h2>
              <div className="step-fields">
                <div className="form-group">
                  <div className="msg-label-row">
                    <label className="form-label" htmlFor="campaign-message">Message Template *</label>
                    <span className="char-counter">{charCount} chars · {msgCount} SMS</span>
                  </div>
                  <textarea
                    id="campaign-message"
                    className={`form-input campaign-textarea ${errors.message ? 'error' : ''}`}
                    style={errors.message ? {borderColor: '#ef4444', backgroundColor: '#fef2f2'} : {}}
                    value={message}
                    onChange={e => { setErrors(prev => ({ ...prev, message: '' })); setMessage(e.target.value); }}
                    rows={7}
                  />
                  {errors.message && <span style={{color: '#ef4444', fontSize: '11px', marginTop: '4px'}}>{errors.message}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Insert Variable</label>
                  <div className="variable-chips">
                    {VARIABLES.map(v => (
                      <button key={v} className="var-chip" onClick={() => insertVar(v)} type="button" id={`var-${v}`}>{v}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 2 && (
            <div className="card campaign-step-card fade-in">
              <h2 className="step-title">Select Leads</h2>
              <div className="step-fields">
                <div className="lead-mode-toggle">
                  <button className={`lead-mode-btn ${leadMode === 'all' ? 'active' : ''}`} onClick={() => setLeadMode('all')} type="button" id="mode-all-leads">All Leads</button>
                  <button className={`lead-mode-btn ${leadMode === 'specific' ? 'active' : ''}`} onClick={() => setLeadMode('specific')} type="button" id="mode-specific-leads">Select Specific</button>
                </div>
                <div className="lead-count-box">
                  <span className="lead-count-num">847</span>
                  <span className="lead-count-label">parents will receive this message</span>
                </div>
                {leadMode === 'all' && (
                  <div className="plan-warning">
                    ⚠️ Your Pro plan limit is <strong>1,000 messages/month</strong>. You have 153 remaining.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4 */}
          {step === 3 && (
            <div className="card campaign-step-card fade-in">
              <h2 className="step-title">Schedule Campaign</h2>
              <div className="step-fields">
                <div className="send-now-toggle">
                  <label className="toggle-label" htmlFor="send-now-toggle">
                    <span>Send Now</span>
                    <div className={`toggle-switch ${sendNow ? 'on' : ''}`} onClick={() => setSendNow(v => !v)} id="send-now-toggle" role="checkbox" aria-checked={sendNow}>
                      <div className="toggle-knob" />
                    </div>
                  </label>
                </div>
                {!sendNow && (
                  <div className="schedule-pickers">
                    <div className="form-group">
                      <label className="form-label" htmlFor="sched-date">Date</label>
                      <input id="sched-date" type="date" className="form-input" value={schedDate} onChange={e => setSchedDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="sched-time">Time</label>
                      <input id="sched-time" type="time" className="form-input" value={schedTime} onChange={e => setSchedTime(e.target.value)} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Bottom action bar */}
          <div className="campaign-action-bar">
            <div className="campaign-progress">Step {step + 1} of {steps.length}</div>
            <div className="campaign-nav-btns">
              {step > 0 && (
                <button className="btn btn-ghost" onClick={() => { setErrors({}); setGlobalErrorMsg(''); setStep(s => s - 1); }} type="button" id="prev-step-btn">
                  <ChevronLeft size={16} /> Back
                </button>
              )}
              <button className="btn btn-outline" type="button" id="save-draft-btn">Save as Draft</button>
              {step < steps.length - 1 ? (
                <button className="btn btn-primary" onClick={handleNext} type="button" id="next-step-btn">
                  Next <ChevronRight size={16} />
                </button>
              ) : (
                <button 
                  className="btn btn-primary" 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  type="button" 
                  id="launch-campaign-btn"
                >
                  {isSubmitting ? 'Launching...' : '🚀 Launch Campaign'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* WhatsApp Preview */}
        <div className="campaign-preview-col">
          <div className="wa-preview-label">
            <SmartphoneIcon size={14} /> Live Preview
          </div>
          <div className="wa-phone-frame">
            <div className="wa-phone-header">
              <div className="wa-back-arrow">←</div>
              <div className="wa-contact-info">
                <div className="wa-avatar">SV</div>
                <div>
                  <div className="wa-contact-name">Sri Vidya School</div>
                  <div className="wa-contact-status">Business Account</div>
                </div>
              </div>
              <div className="wa-header-dots">⋮</div>
            </div>
            <div className="wa-chat-area">
              <div className="wa-date-pill">Today</div>
              <div className="wa-bubble sent">
                <div className="wa-bubble-text">
                  {previewMsg.split('\n').map((line, i) => (
                    <span key={i}>{line}<br/></span>
                  ))}
                </div>
                <div className="wa-time">10:30 AM ✓✓</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
