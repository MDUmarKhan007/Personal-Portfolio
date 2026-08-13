import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
  FiChevronDown,
  FiGithub,
  FiLinkedin,
  FiInstagram,
} from "react-icons/fi";
import { personalInfo, faqs, workingHours } from "@/data/portfolio";
import RippleButton from "@/components/common/RippleButton";

// EmailJS configuration — replace these with your own credentials.
// See https://www.emailjs.com/docs/react-installation/
const EMAILJS_SERVICE_ID = "service_2irstba"; // Replace with your EmailJS service ID
const EMAILJS_TEMPLATE_ID = "template_mfjge9h"; // Replace with your EmailJS template ID
const EMAILJS_PUBLIC_KEY = "oTWPamgRKcuWGsAY6"; // Replace with your EmailJS public key

function FaqItem({ faq, index }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className="font-poppins font-semibold pr-4">{faq.question}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <FiChevronDown className="text-primary-500 shrink-0" size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-muted leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Try EmailJS if configured; otherwise simulate success.
    if (EMAILJS_PUBLIC_KEY && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
      emailjs
        .sendForm(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          formRef.current,
          EMAILJS_PUBLIC_KEY,
        )
        .then(() => {
          setStatus("success");
          setForm({ name: "", email: "", subject: "", message: "" });
          setTimeout(() => setStatus("idle"), 5000);
        })
        .catch(() => {
          setStatus("error");
          setTimeout(() => setStatus("idle"), 5000);
        });
    } else {
      // Demo mode — no real send, but shows the success animation.
      setTimeout(() => {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      }, 1200);
    }
  };

  const contactInfo = [
    {
      icon: FiMail,
      label: "Email",
      value: 'mdumarkhan204@gmail.com',
      href: `mailto:${'mdumarkhan204@gmail.com'}`,
    },
    {
      icon: FiPhone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
    },
    {
      icon: FiMapPin,
      label: "Location",
      value: personalInfo.location,
      href: "#",
    },
  ];

  const socials = [
    { icon: FiGithub, href: personalInfo.socials.github, label: "GitHub" },
    {
      icon: FiLinkedin,
      href: personalInfo.socials.linkedin,
      label: "LinkedIn",
    },
    {
      icon: FiInstagram,
      href: personalInfo.socials.instagram,
      label: "Instagram",
    },
  ];

  return (
    <div className="pt-28 pb-12">
      {/* Header */}
      <section className="section-padding text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            Get In Touch
          </p>
          <h1 className="font-poppins text-4xl sm:text-5xl font-bold mb-4">
            Let's <span className="gradient-text">talk</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? I'd love to hear from
            you. Fill out the form below and I'll get back to you within 24
            hours.
          </p>
        </motion.div>
      </section>

      {/* Contact grid */}
      <section className="section-padding mb-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 glass-card rounded-3xl p-8"
          >
            <h2 className="font-poppins text-2xl font-bold mb-6">
              Send me a message
            </h2>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl glass outline-none focus:ring-2 focus:ring-primary-500/50 text-sm"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium mb-2"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl glass outline-none focus:ring-2 focus:ring-primary-500/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  htmlFor="subject"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className="w-full px-4 py-3 rounded-xl glass outline-none focus:ring-2 focus:ring-primary-500/50 text-sm"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl glass outline-none focus:ring-2 focus:ring-primary-500/50 text-sm resize-none"
                />
              </div>

              <RippleButton
                type="submit"
                disabled={status === "sending" || status === "success"}
                className="btn-primary w-full disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                    Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <FiCheckCircle size={18} /> Message Sent!
                  </>
                ) : (
                  <>
                    <FiSend size={18} /> Send Message
                  </>
                )}
              </RippleButton>
            </form>

            {/* Success animation */}
            <AnimatePresence>
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 text-success-500 text-sm"
                >
                  <FiCheckCircle /> Thanks for reaching out! I'll get back to
                  you soon.
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-error-500 text-sm"
                >
                  Something went wrong. Please try emailing me directly at{" "}
                  {personalInfo.email}.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-2xl p-5 flex items-center gap-4 block"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shrink-0">
                  <info.icon className="text-white" size={22} />
                </div>
                <div>
                  <p className="text-muted text-xs">{info.label}</p>
                  <p className="font-semibold text-sm">{info.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Working hours */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <FiClock className="text-primary-500" size={20} />
                <h3 className="font-poppins font-semibold">Working Hours</h3>
              </div>
              <div className="space-y-2">
                {workingHours.map((w) => (
                  <div key={w.day} className="flex justify-between text-sm">
                    <span className="text-muted">{w.day}</span>
                    <span className="font-medium">{w.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Socials */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="font-poppins font-semibold mb-3">Follow Me</h3>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-11 h-11 rounded-full glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary-500 transition-colors"
                  >
                    <s.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="section-padding mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl overflow-hidden h-80"
        >
          <iframe
            title="Location map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-122.5%2C37.7%2C-122.3%2C37.85&layer=mapnik"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="text-center mb-10">
          <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm uppercase tracking-wider mb-3">
            FAQ
          </p>
          <h2 className="font-poppins text-3xl sm:text-4xl font-bold">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <FaqItem key={i} faq={faq} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
