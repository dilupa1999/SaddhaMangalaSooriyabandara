"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { TRANSLATIONS } from "@/data/profile";
import { useLanguage } from "@/hooks/useLanguage";
import { SectionReveal } from "@/components/animations/SectionReveal";
import {
  InstagramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "@/components/ui/SocialIcons";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Validated frontend-only contact inquiry form with success animation.
 */
export function ContactForm() {
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Please write a brief message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // TODO: Connect this form submission to an email delivery service such as Resend (/api/contact) or Formspree.
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.04] bg-[#08111D]/55 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column */}
          <SectionReveal className="lg:col-span-5">
            <span className="font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.35em] text-[#2E9BFF] uppercase">
              INQUIRIES & COLLABORATIONS
            </span>
            <h2
              className={`mt-2 font-[family-name:var(--font-montserrat)] text-xl font-light tracking-[0.28em] text-white uppercase sm:text-2xl ${
                lang === "si" ? "font-[family-name:var(--font-sinhala)] tracking-normal" : ""
              }`}
            >
              {t.contactTitle}{" "}
              <span className="text-[#2E9BFF]">{t.contactHighlight}</span>
            </h2>
            <div className="mt-3.5 h-[1.5px] w-10 bg-[#2E9BFF]" />

            <p className="mt-6 text-sm font-light leading-7 text-[#8FA3B8]">
              For television script commissions, media consulting, speaking
              invitations, or IMPAS training inquiries, send a message using the
              form.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <span className="font-[family-name:var(--font-montserrat)] text-[9px] tracking-[0.3em] text-[#4A6580] uppercase">
                CHANNELS
              </span>
              <a
                href="#"
                aria-label="Instagram profile placeholder"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#8FA3B8] transition hover:border-[#2E9BFF] hover:text-[#5CB3FF]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="X profile placeholder"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#8FA3B8] transition hover:border-[#2E9BFF] hover:text-[#5CB3FF]"
              >
                <XTwitterIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="YouTube channel placeholder"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#8FA3B8] transition hover:border-[#2E9BFF] hover:text-[#5CB3FF]"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>
          </SectionReveal>

          {/* Right column: Form */}
          <SectionReveal className="lg:col-span-7" delay={0.1}>
            <div className="clinical-card p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#2E9BFF]/60 bg-[#2E9BFF]/15 text-[#5CB3FF] shadow-[0_0_28px_rgba(46,155,255,0.35)]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="mt-5 font-[family-name:var(--font-montserrat)] text-base font-medium tracking-[0.24em] text-white uppercase">
                      MESSAGE RECEIVED
                    </h3>
                    <p className="mt-2 max-w-md text-xs font-light leading-relaxed text-[#8FA3B8]">
                      Thank you for reaching out. This frontend preview validated your
                      inquiry cleanly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-lg border border-white/15 px-4 py-2 font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.24em] text-[#5CB3FF] uppercase transition hover:border-[#2E9BFF]"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form-fields"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.28em] text-[#8FA3B8] uppercase"
                        >
                          YOUR NAME
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-lg border border-white/10 bg-[#050B14]/85 px-4 py-3 text-sm text-white placeholder-[#4A6580] transition focus:border-[#2E9BFF] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.28em] text-[#8FA3B8] uppercase"
                        >
                          EMAIL ADDRESS
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-white/10 bg-[#050B14]/85 px-4 py-3 text-sm text-white placeholder-[#4A6580] transition focus:border-[#2E9BFF] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-400">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block font-[family-name:var(--font-montserrat)] text-[10px] tracking-[0.28em] text-[#8FA3B8] uppercase"
                      >
                        MESSAGE
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share details of your project, inquiry, or event..."
                        className="w-full rounded-lg border border-white/10 bg-[#050B14]/85 px-4 py-3 text-sm text-white placeholder-[#4A6580] transition focus:border-[#2E9BFF] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                      <span className="inline-flex items-center gap-2 text-xs text-[#4A6580]">
                        <Mail className="h-3.5 w-3.5 text-[#2E9BFF]" aria-hidden="true" />
                        Frontend validation enabled
                      </span>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 rounded-lg bg-[#2E9BFF] px-6 py-3 font-[family-name:var(--font-montserrat)] text-[10px] font-medium tracking-[0.28em] text-white uppercase shadow-[0_0_24px_rgba(46,155,255,0.4)] transition hover:bg-[#5CB3FF] focus-visible:outline-2 focus-visible:outline-white"
                      >
                        <span>SEND MESSAGE</span>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
