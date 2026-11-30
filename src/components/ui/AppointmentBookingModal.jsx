import React, { useState, useEffect, useCallback } from "react";
import { motion as Motion, AnimatePresence } from "motion/react";
import {
  X,
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  MessageSquare,
  CheckCircle2,
  Loader2,
  CalendarCheck2,
} from "lucide-react";

const inputBase =
  "w-full rounded-[10px] border border-[#0F172A]/15 bg-[#F1F5F9] px-3.5 py-2.5 text-[14px] font-normal text-[#0F172A] outline-none transition-all placeholder:text-[#0F172A]/40 focus:border-[#00488E] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#00488E]/15";

const inputError =
  "border-red-400 bg-red-50 focus:border-red-400 focus:ring-red-400/10";

function Field({ label, htmlFor, required, error, children }) {
  const errorId = htmlFor ? `${htmlFor}-error` : undefined;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-[12px] font-medium uppercase tracking-[0.04em] text-[#00488E]">
        {label}
        {required && <span className="ml-1 text-[#00488E]" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} className="text-[11px] font-medium text-red-500" aria-live="polite">
          {error}
        </p>
      )}
    </div>
  );
}

const timeSlotOptions = [
  "10:00 AM – 11:00 AM",
  "11:30 AM – 12:30 PM",
  "02:00 PM – 03:00 PM",
  "03:30 PM – 04:30 PM",
  "05:00 PM – 06:00 PM",
];

const topicOptions = [
  "Digital Marketing & Growth Strategy",
  "Website & Custom Software Architecture",
  "Brand Identity & Creative Production",
  "Search Engine Optimization (SEO)",
  "Paid Performance Campaigns (Meta & Google)",
  "General Business & Tech Consultation",
];

export default function AppointmentBookingModal({ isOpen, onClose }) {
  const todayStr = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: todayStr,
    timeSlot: timeSlotOptions[0],
    topic: topicOptions[0],
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[0-9+\-\s()]{7,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number (7–15 digits).";
    }
    if (!formData.date) {
      newErrors.date = "Please pick a preferred date.";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const valErrors = validate();
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }

    setSubmitting(true);
    // Reliable simulated confirmation flow
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-booking-title"
        >
          {/* Backdrop */}
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="absolute inset-0 bg-[#00488E]/60 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="
              relative
              z-10
              flex
              w-full
              max-w-xl
              flex-col
              overflow-hidden
              rounded-2xl
              bg-[#FFFFFF]
              border border-[#0F172A]/10
              shadow-2xl
              max-h-[92vh]
            "
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between border-b border-[#0F172A]/10 bg-[#FFFFFF] px-5 sm:px-7 py-4 z-20">
              <div className="flex-1 min-w-0 pr-3 space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#00488E]/15 bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.04em] text-[#00488E]">
                  <CalendarCheck2 className="w-3 h-3 text-[#00488E]" />
                  Strategy Session
                </span>

                <h2 id="appointment-booking-title" className="heading-card text-xl sm:text-2xl text-[#0F172A]">
                  Appointment Booking Form
                </h2>

                <p className="text-[13px] text-[#0F172A]/75">
                  Select a convenient date and time to consult with our leadership team.
                </p>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={handleResetAndClose}
                className="h-9 w-9 flex items-center justify-center rounded-lg bg-[#F1F5F9] hover:bg-[#00488E] text-[#00488E] hover:text-[#FFFFFF] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00488E] cursor-pointer"
                aria-label="Close modal"
              >
                <X size={16} strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 sm:px-7 py-5">
              {submitted ? (
                <Motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#00488E] border border-[#00488E]/20">
                    <CheckCircle2 size={28} aria-hidden="true" />
                  </div>
                  <h3 className="heading-card mb-2 text-xl text-[#0F172A]">
                    Appointment Booked!
                  </h3>
                  <p className="text-[14px] text-[#0F172A]/80 max-w-sm mb-4 leading-[1.6]">
                    Thank you, <strong>{formData.fullName}</strong>. We have scheduled your appointment on{" "}
                    <strong>{formData.date}</strong> at <strong>{formData.timeSlot}</strong>.
                  </p>
                  <p className="text-[13px] text-[#0F172A]/65 max-w-xs">
                    A confirmation email and calendar invitation will be sent to <strong>{formData.email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="mt-6 inline-flex items-center justify-center rounded-[10px] bg-[#00488E] hover:bg-[#F7A800] hover:text-[#00488E] text-[#FFFFFF] px-6 py-2.5 text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </Motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
                  {/* Full Name */}
                  <Field label="Full Name" htmlFor="appt-fullName" required error={errors.fullName}>
                    <div className="relative">
                      <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                      <input
                        type="text"
                        name="fullName"
                        id="appt-fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="John Doe"
                        autoComplete="name"
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? "appt-fullName-error" : undefined}
                        className={`${inputBase} pl-9 ${errors.fullName ? inputError : ""}`}
                      />
                    </div>
                  </Field>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label="Work / Contact Email" htmlFor="appt-email" required error={errors.email}>
                      <div className="relative">
                        <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                        <input
                          type="email"
                          name="email"
                          id="appt-email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "appt-email-error" : undefined}
                          className={`${inputBase} pl-9 ${errors.email ? inputError : ""}`}
                        />
                      </div>
                    </Field>

                    <Field label="Phone Number" htmlFor="appt-phone" required error={errors.phone}>
                      <div className="relative">
                        <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                        <input
                          type="tel"
                          name="phone"
                          id="appt-phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          autoComplete="tel"
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "appt-phone-error" : undefined}
                          className={`${inputBase} pl-9 ${errors.phone ? inputError : ""}`}
                        />
                      </div>
                    </Field>
                  </div>

                  {/* Date & Time Slot */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label="Preferred Date" htmlFor="appt-date" required error={errors.date}>
                      <div className="relative">
                        <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
                        <input
                          type="date"
                          name="date"
                          id="appt-date"
                          min={todayStr}
                          value={formData.date}
                          onChange={handleChange}
                          aria-invalid={!!errors.date}
                          aria-describedby={errors.date ? "appt-date-error" : undefined}
                          className={`${inputBase} pl-9 cursor-pointer ${errors.date ? inputError : ""}`}
                        />
                      </div>
                    </Field>

                    <Field label="Preferred Time Slot" htmlFor="appt-timeSlot" required>
                      <div className="relative">
                        <Clock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
                        <select
                          name="timeSlot"
                          id="appt-timeSlot"
                          value={formData.timeSlot}
                          onChange={handleChange}
                          className={`${inputBase} pl-9 cursor-pointer`}
                        >
                          {timeSlotOptions.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Field>
                  </div>

                  {/* Discussion Topic */}
                  <Field label="Discussion Area" htmlFor="appt-topic">
                    <select
                      name="topic"
                      id="appt-topic"
                      value={formData.topic}
                      onChange={handleChange}
                      className={`${inputBase} cursor-pointer`}
                    >
                      {topicOptions.map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {/* Specific Questions / Notes */}
                  <Field label="Specific Questions / Background" htmlFor="appt-notes">
                    <div className="relative">
                      <MessageSquare size={14} className="absolute left-3 top-2.5 text-slate-400" aria-hidden="true" />
                      <textarea
                        name="notes"
                        id="appt-notes"
                        rows={2.5}
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Share any background details or questions you would like us to prepare for…"
                        className={`${inputBase} resize-none pl-8 pt-2`}
                      />
                    </div>
                  </Field>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="
                      mt-1
                      flex
                      w-full
                      items-center
                      justify-center
                      gap-2
                      rounded-[10px]
                      bg-[#F7A800]
                      hover:bg-[#00488E]
                      px-5
                      py-3.5
                      text-[14px]
                      sm:text-[15px]
                      font-semibold
                      text-[#00488E]
                      hover:text-[#FFFFFF]
                      transition-colors
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                      cursor-pointer
                      shadow-sm
                    "
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                        Confirming Appointment…
                      </>
                    ) : (
                      <>
                        <span>Confirm Appointment Booking</span>
                        <CalendarCheck2 size={15} aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
