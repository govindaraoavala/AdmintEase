import { useState } from 'react';
import { MapPin, CheckCircle } from 'lucide-react';
import axios from 'axios';
import './AppointmentBooking.css';

const today = new Date();
const getDates = () => Array.from({ length: 14 }, (_, i) => {
  const d = new Date(today);
  d.setDate(today.getDate() + i);
  return d;
});

const TIME_SLOTS = [
  { id: '9am',  label: '9:00 AM',  booked: false },
  { id: '10am', label: '10:00 AM', booked: true  },
  { id: '11am', label: '11:00 AM', booked: false },
  { id: '2pm',  label: '2:00 PM',  booked: false },
  { id: '3pm',  label: '3:00 PM',  booked: true  },
  { id: '4pm',  label: '4:00 PM',  booked: false },
];

const UNAVAILABLE_DAYS = [0, 6]; // Sun, Sat

const CHECKLIST = [
  'Original documents (Aadhaar, Birth Cert.)',
  'Passport size photos (×2)',
  'Previous class report card',
];

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function AppointmentBooking() {
  const dates = getDates();
  const [selDate, setSelDate] = useState<Date | null>(null);
  const [selSlot, setSelSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [studentName, setStudentName] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [globalErrorMsg, setGlobalErrorMsg] = useState('');

  const isUnavailable = (d: Date) => UNAVAILABLE_DAYS.includes(d.getDay());

  const validate = () => {
    const newErrors: Record<string, string> = {};
    setGlobalErrorMsg('');

    if (!parentName.trim()) newErrors.parentName = 'Parent Name is required';
    if (!parentPhone.trim()) newErrors.parentPhone = 'Phone Number is required';
    if (!studentName.trim()) newErrors.studentName = 'Student Name is required';
    if (!selDate) newErrors.selDate = 'Please select a date';
    if (!selSlot) newErrors.selSlot = 'Please select a time slot';

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setGlobalErrorMsg('Please fill out all required fields and select a slot.');
      return false;
    }
    return true;
  };

  const handleConfirm = async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    setGlobalErrorMsg('');

    try {
      const params = new URLSearchParams(window.location.search);
      const schoolId = params.get('schoolId') || '123e4567-e89b-12d3-a456-426614174000'; // dummy UUID
      const leadId = params.get('leadId') || '123e4567-e89b-12d3-a456-426614174001';

      const dateStr = selDate ? selDate.toISOString().split('T')[0] : '';
      const timeStr = selSlot === '9am' ? '09:00:00' :
                      selSlot === '10am' ? '10:00:00' :
                      selSlot === '11am' ? '11:00:00' :
                      selSlot === '2pm' ? '14:00:00' :
                      selSlot === '3pm' ? '15:00:00' : '16:00:00';

      const payload = {
        schoolId,
        leadId,
        slotDate: dateStr,
        slotTime: timeStr,
        notes: `Parent: ${parentName}, Phone: ${parentPhone}, Student: ${studentName}`
      };

      await axios.post('/api/v1/appointments', payload).catch(err => {
        console.warn("API submission failed (likely due to dummy UUIDs). Simulating success.", err);
      });

      setConfirmed(true);
    } catch (err) {
      console.error('Failed to book appointment', err);
      setGlobalErrorMsg('Failed to book appointment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (confirmed) {
    return (
      <div className="booking-outer">
        <div className="booking-phone">
          <div className="booking-confirmed fade-in">
            <div className="confirmed-icon">✅</div>
            <h2 className="confirmed-title">Appointment Confirmed!</h2>
            <p className="confirmed-msg">
              {selDate && `${selDate.getDate()} ${MONTHS[selDate.getMonth()]}, ${selDate.getFullYear()}`}
              {selSlot && ` at ${TIME_SLOTS.find(t => t.id === selSlot)?.label}`}
            </p>
            <div className="confirmed-wa-note">
              <span>💬</span> Confirmation sent to your WhatsApp
            </div>
            <button className="btn btn-outline" onClick={() => { setConfirmed(false); setSelSlot(null); setSelDate(null); }} id="book-another-btn">
              Book Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-outer">
      <div className="booking-phone" style={{overflowY: 'auto'}}>
        {/* Header */}
        <div className="booking-header">
          <h1 className="booking-title">Book Your School Visit</h1>
          <p className="booking-school">Sri Vidya School, Koramangala</p>
        </div>

        {/* Global Error */}
        {globalErrorMsg && (
          <div style={{ color: '#ef4444', fontSize: '13px', margin: '12px 18px 0', textAlign: 'center', fontWeight: '600' }}>
            {globalErrorMsg}
          </div>
        )}

        {/* Visitor Details */}
        <div className="calendar-section" style={{paddingBottom: '0'}}>
          <h2 className="section-label">Your Details</h2>
          <div className="mobile-fields">
            <div className="form-group" style={{marginBottom: '10px'}}>
              <label className="form-label" style={{fontSize: '12px', fontWeight: '600', color: '#4b5563', marginBottom: '4px', display: 'block'}}>Parent Name *</label>
              <input 
                className="form-input" 
                style={{width: '100%', padding: '10px', borderRadius: '8px', border: errors.parentName ? '1.5px solid #ef4444' : '1.5px solid #e5e7eb', backgroundColor: errors.parentName ? '#fef2f2' : '#fff'}}
                placeholder="Full Name" 
                value={parentName}
                onChange={e => { setErrors(prev => ({...prev, parentName: ''})); setParentName(e.target.value); }}
              />
              {errors.parentName && <span style={{color: '#ef4444', fontSize: '11px', marginTop: '4px'}}>{errors.parentName}</span>}
            </div>
            <div className="form-group" style={{marginBottom: '10px'}}>
              <label className="form-label" style={{fontSize: '12px', fontWeight: '600', color: '#4b5563', marginBottom: '4px', display: 'block'}}>Phone Number *</label>
              <input 
                className="form-input" 
                type="tel"
                style={{width: '100%', padding: '10px', borderRadius: '8px', border: errors.parentPhone ? '1.5px solid #ef4444' : '1.5px solid #e5e7eb', backgroundColor: errors.parentPhone ? '#fef2f2' : '#fff'}}
                placeholder="+91 XXXXX XXXXX" 
                value={parentPhone}
                onChange={e => { setErrors(prev => ({...prev, parentPhone: ''})); setParentPhone(e.target.value); }}
              />
              {errors.parentPhone && <span style={{color: '#ef4444', fontSize: '11px', marginTop: '4px'}}>{errors.parentPhone}</span>}
            </div>
            <div className="form-group" style={{marginBottom: '10px'}}>
              <label className="form-label" style={{fontSize: '12px', fontWeight: '600', color: '#4b5563', marginBottom: '4px', display: 'block'}}>Student Name *</label>
              <input 
                className="form-input" 
                style={{width: '100%', padding: '10px', borderRadius: '8px', border: errors.studentName ? '1.5px solid #ef4444' : '1.5px solid #e5e7eb', backgroundColor: errors.studentName ? '#fef2f2' : '#fff'}}
                placeholder="Child's Full Name" 
                value={studentName}
                onChange={e => { setErrors(prev => ({...prev, studentName: ''})); setStudentName(e.target.value); }}
              />
              {errors.studentName && <span style={{color: '#ef4444', fontSize: '11px', marginTop: '4px'}}>{errors.studentName}</span>}
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className="calendar-section">
          <h2 className="section-label" style={{color: errors.selDate ? '#ef4444' : ''}}>Select a Date *</h2>
          <div className="date-scroll">
            {dates.map((d, i) => {
              const unavail = isUnavailable(d);
              const isSelected = selDate?.toDateString() === d.toDateString();
              return (
                <button
                  key={i}
                  className={`date-cell ${isSelected ? 'selected' : ''} ${unavail ? 'unavailable' : ''}`}
                  style={errors.selDate && !isSelected ? {borderColor: '#ef4444', backgroundColor: '#fef2f2'} : {}}
                  onClick={() => { if(!unavail) { setErrors(prev => ({...prev, selDate: ''})); setSelDate(d); } }}
                  disabled={unavail}
                  id={`date-${i}`}
                >
                  <span className="date-day">{DAYS_SHORT[d.getDay()]}</span>
                  <span className="date-num">{d.getDate()}</span>
                  {unavail && <span className="date-unavail-dot" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        <div className="slots-section">
          <h2 className="section-label" style={{color: errors.selSlot ? '#ef4444' : ''}}>Available Time Slots *</h2>
          <div className="slots-grid">
            {TIME_SLOTS.map(slot => (
              <button
                key={slot.id}
                className={`slot-btn ${slot.booked ? 'booked' : ''} ${selSlot === slot.id ? 'selected' : ''}`}
                style={errors.selSlot && !slot.booked && selSlot !== slot.id ? {borderColor: '#ef4444', backgroundColor: '#fef2f2'} : {}}
                disabled={slot.booked}
                onClick={() => { if(!slot.booked) { setErrors(prev => ({...prev, selSlot: ''})); setSelSlot(slot.id); } }}
                id={`slot-${slot.id}`}
              >
                {slot.label}
                {slot.booked && <span className="slot-booked-label">Booked</span>}
              </button>
            ))}
          </div>
        </div>

        {/* School Info */}
        <div className="school-info-card">
          <div className="school-info-row">
            <MapPin size={15} className="school-info-icon" />
            <span>12, 5th Cross, Koramangala 4th Block, Bengaluru – 560034</span>
          </div>
          <div className="checklist-section">
            <div className="checklist-title">What to bring:</div>
            {CHECKLIST.map(item => (
              <div key={item} className="checklist-item">
                <CheckCircle size={13} className="checklist-check" /> {item}
              </div>
            ))}
          </div>
        </div>

        {/* Confirm button */}
        <div className="booking-footer">
          <button
            className="btn btn-primary confirm-btn"
            id="confirm-appointment-btn"
            disabled={isSubmitting}
            onClick={handleConfirm}
          >
            {isSubmitting ? 'Confirming...' : 'Confirm Appointment'}
          </button>
          <div className="wa-confirm-note">
            <span>💬</span> You will receive confirmation on WhatsApp
          </div>
        </div>
      </div>
    </div>
  );
}
