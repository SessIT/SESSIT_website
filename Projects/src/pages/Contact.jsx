import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  User,
  Briefcase,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Linkedin,
  Clock,
  ShieldCheck,
  Sparkles,
  Zap,
  Rocket,
  Globe2,
  LockKeyhole,
} from "lucide-react";
import background from "../assets/backgroundimage.jpg"; // <- change this path easily

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function ContactUs() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    phone: "",
    purpose: "",
    contactMethod: "Email",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error("EmailJS environment variables are missing");
      }
      
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          role: formData.role,
          phone: formData.phone || "Not specified",
          purpose: formData.purpose,
          contactMethod: formData.contactMethod,
          subject: formData.subject,
          message: formData.message,
        },
        PUBLIC_KEY
      );

      setSubmitStatus("success");

      setFormData({
        name: "",
        email: "",
        role: "",
        phone: "",
        purpose: "",
        contactMethod: "Email",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3.5 bg-transparent border border-white/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#00D4FF] focus:ring-2 focus:ring-[#00D4FF]/25 transition-all";

  const labelClass = "text-sm font-semibold text-slate-300";

  return (
    <section className="relative min-h-screen overflow-hidden  text-white"
             style={{ backgroundImage: `url(${background})`, backgroundSize: "cover", backgroundPosition: "center", fontFamily: "'Inter', 'Syne', sans-serif" }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&family=Syne:wght@700;800&display=swap"
        rel="stylesheet"
      />
      <div className="absolute inset-0">
        <div className="absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full bg-[#00D4FF]/20 blur-[150px]" />
        <div className="absolute -bottom-32 -right-32 h-[520px] w-[520px] rounded-full bg-[#FF4D9D]/20 blur-[150px]" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/20 blur-[130px]" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:70px_70px] opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8">
              <Link
                to="/"
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-[#00D4FF]/20
                  bg-[#00D4FF]/10
                  px-5
                  py-2.5
                  text-sm
                  font-semibold
                  text-[#00D4FF]
                  backdrop-blur-md
                  transition-all
                  duration-300
                  hover:bg-[#00D4FF]/20
                  hover:border-[#00D4FF]/40
                  hover:shadow-[0_0_20px_rgba(0,212,255,0.25)]
                  hover:-translate-x-1
                "
              >
                <ArrowLeft size={16} />
                Back to Home
              </Link>
            </div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-4 py-2 text-sm font-semibold text-[#00D4FF]">
              <Sparkles size={16} />
              Digital-first collaboration starts here
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Transform Ideas Into
              <span className="block bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#FF4D9D] bg-clip-text text-transparent">
                Digital Excellence
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Ready to discuss your project, explore collaboration opportunities,
              or build the next-generation digital experience? Let’s start the
              conversation.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Zap,
                  title: "Fast Response",
                  value: "Average reply time under 12 hours",
                  color: "#00D4FF",
                },
                {
                  icon: Rocket,
                  title: "Innovation First",
                  value: "Modern, scalable digital solutions",
                  color: "#FF4D9D",
                },
                {
                  icon: Globe2,
                  title: "Global Collaboration",
                  value: "Available for remote partnerships",
                  color: "#7C3AED",
                },
                {
                  icon: LockKeyhole,
                  title: "Trusted Partnership",
                  value: "Secure, confidential communication",
                  color: "#00E676",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-xl shadow-[0_0_30px_rgba(0,212,255,0.05)]"
                >
                  <div
                    className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{
                      background: `${item.color}18`,
                      color: item.color,
                    }}
                  >
                    <item.icon size={22} />
                  </div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <Mail size={18} className="text-[#00D4FF]" />
                <span className="text-sm text-slate-300">
                  sessitteam@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <Phone size={18} className="text-[#FF4D9D]" />
                <span className="text-sm text-slate-300">
                  +91 98765 43210
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <MapPin size={18} className="text-[#7C3AED]" />
                <span className="text-sm text-slate-300">Chennai, India</span>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <Clock size={18} className="text-[#00E676]" />
                <span className="text-sm text-slate-300">
                  Response within 24 hours
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="rounded-[32px] border border-white/10 bg-white/[0.06] p-6 shadow-[0_0_70px_rgba(0,212,255,0.16)] backdrop-blur-2xl sm:p-8"
          >
            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-wider text-[#00D4FF]">
                Get In Touch
              </p>
              <h2 className="mt-2 text-3xl font-black text-white">
                Start a Conversation
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Whether you’re looking for a development partner, technical
                consultation, project collaboration, or career opportunities,
                we’d love to hear from you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className={labelClass}>Full Name *</label>
                  <div className="relative">
                    <User
                      className="absolute left-4 top-4 text-slate-500"
                      size={18}
                    />
                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Email Address *</label>
                  <div className="relative">
                    <Mail
                      className="absolute left-4 top-4 text-slate-500"
                      size={18}
                    />
                    <input
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className={labelClass}>Your Role *</label>
                  <select
                    name="role"
                    required
                    value={formData.role}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="" disabled className="bg-[#050816]">
                      Select your role
                    </option>
                    <option className="bg-[#050816]">HR / Recruiter</option>
                    <option className="bg-[#050816]">
                      Client / Business Owner
                    </option>
                    <option className="bg-[#050816]">
                      Developer / Colleague
                    </option>
                    <option className="bg-[#050816]">Student</option>
                    <option className="bg-[#050816]">
                      Educator / Professor
                    </option>
                    <option className="bg-[#050816]">Freelancer</option>
                    <option className="bg-[#050816]">
                      Other Professional
                    </option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>Phone Number</label>
                  <div className="relative">
                    <Phone
                      className="absolute left-4 top-4 text-slate-500"
                      size={18}
                    />
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 9876543210"
                      className={`${inputClass} pl-11`}
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className={labelClass}>Purpose *</label>
                  <select
                    name="purpose"
                    required
                    value={formData.purpose}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="" disabled className="bg-[#050816]">
                      Select purpose
                    </option>
                    <option className="bg-[#050816]">Job Opportunity</option>
                    <option className="bg-[#050816]">
                      Project Collaboration
                    </option>
                    <option className="bg-[#050816]">Freelance Work</option>
                    <option className="bg-[#050816]">
                      Technical Consultation
                    </option>
                    <option className="bg-[#050816]">Networking</option>
                    <option className="bg-[#050816]">
                      Mentorship / Guidance
                    </option>
                    <option className="bg-[#050816]">
                      Feedback / Suggestions
                    </option>
                    <option className="bg-[#050816]">Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className={labelClass}>
                    Preferred Contact Method *
                  </label>
                  <select
                    name="contactMethod"
                    required
                    value={formData.contactMethod}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option className="bg-[#050816]">Email</option>
                    <option className="bg-[#050816]">WhatsApp</option>
                    <option className="bg-[#050816]">Phone Call</option>
                    <option className="bg-[#050816]">LinkedIn Message</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className={labelClass}>Subject *</label>
                <div className="relative">
                  <Briefcase
                    className="absolute left-4 top-4 text-slate-500"
                    size={18}
                  />
                  <input
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity / Collaboration"
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className={labelClass}>Message *</label>
                <div className="relative">
                  <MessageSquare
                    className="absolute left-4 top-4 text-slate-500"
                    size={18}
                  />
                  <textarea
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, opportunity, or inquiry in detail..."
                    className={`${inputClass} resize-none pl-11`}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[#00D4FF]/20 bg-[#00D4FF]/10 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 text-[#00D4FF]" size={20} />
                  <p className="text-sm leading-6 text-slate-300">
                    All fields marked with * are required. We’ll respond using
                    your preferred contact method within 24 hours.
                  </p>
                </div>
              </div>

             <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={
                  !isSubmitting
                    ? {
                        scale: 1.02,
                        boxShadow: "0 0 55px rgba(0,149,255,0.45)",
                      }
                    : {}
                }
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                className="
                  group
                  relative
                  w-full
                  overflow-hidden
                  rounded-xl
                  bg-gradient-to-r
                  from-[#00C6FF]
                  via-[#0095FF]
                  to-[#0066FF]
                  px-6
                  py-4
                  font-bold
                  text-white
                  shadow-[0_12px_40px_rgba(0,149,255,0.35)]
                  transition-all
                  duration-300
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                <span className="relative z-10 inline-flex items-center justify-center gap-2">
                  {isSubmitting ? (
                    <>
                      <svg
                        className="h-5 w-5 animate-spin"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8H4z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </>
                  )}
                </span>

                <span
                  className="
                    absolute
                    inset-0
                    -translate-x-full
                    bg-gradient-to-r
                    from-[#0047FF]
                    via-[#0066FF]
                    to-[#00C6FF]
                    transition-transform
                    duration-500
                    group-hover:translate-x-0
                  "
                />

                <span
                  className="
                    absolute
                    inset-0
                    opacity-0
                    group-hover:opacity-100
                    transition-opacity
                    duration-300
                    bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)]
                  "
                />
              </motion.button>

              {submitStatus === "success" && (
                <div className="flex items-center gap-3 rounded-xl border border-[#00E676]/30 bg-[#00E676]/10 p-4 text-[#00E676]">
                  <CheckCircle size={20} />
                  <p className="text-sm font-semibold">
                    Message sent successfully!
                  </p>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="flex items-center gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-red-300">
                  <AlertCircle size={20} />
                  <p className="text-sm font-semibold">
                    Something went wrong. Please try again.
                  </p>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}