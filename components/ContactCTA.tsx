"use client";

import { track } from "@/lib/track";
import { useState, useEffect, useRef } from "react";
import { Mail, MapPin, Globe, ArrowRight, CheckCircle2, X, AlertCircle } from "lucide-react";

interface ContactCTAProps {
  isOpen?: boolean;
  onClose?: () => void;
  onOpen?: () => void;
}

export default function ContactCTA({ isOpen: externalIsOpen, onClose: externalOnClose, onOpen: externalOnOpen }: ContactCTAProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Web Application / SaaS");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const dialogTitleId = "contact-dialog-title";
  const bodyHasLock = useRef(false);

  const isModalOpen = externalIsOpen !== undefined ? externalIsOpen : internalIsOpen;
  const handleClose = externalOnClose || (() => setInternalIsOpen(false));
  const handleOpen = externalOnOpen || (() => setInternalIsOpen(true));

  // Reset success state whenever the modal opens so it can be reused
  useEffect(() => {
    if (isModalOpen) {
      setSubmitted(false);
      setErrorMessage("");
    }
  }, [isModalOpen]);

  // Escape key, body scroll lock, and focus management for the modal
  useEffect(() => {
    if (!isModalOpen) {
      if (bodyHasLock.current) {
        document.body.style.overflow = "";
        bodyHasLock.current = false;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    bodyHasLock.current = true;

    const previouslyFocused = document.activeElement as HTMLElement | null;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
        return;
      }
      if (e.key === "Tab") {
        const modal = modalRef.current;
        if (!modal) return;
        const focusables = modal.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    // Focus the first focusable (the close button) on open
    const t = window.setTimeout(() => {
      modalRef.current
        ?.querySelector<HTMLElement>('button, input, select, textarea, a[href]')
        ?.focus();
    }, 0);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(t);
      document.body.style.overflow = previousOverflow;
      bodyHasLock.current = false;
      previouslyFocused?.focus();
    };
  }, [isModalOpen, handleClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget as HTMLFormElement).get("website");
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          projectType,
          message,
          website,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        track("contact_submit", { source: "ContactCTA" });
      } else {
        setErrorMessage(data.error || "Failed to send message. Please check your details.");
      }
    } catch (err) {
      setErrorMessage("Network connection error. Please try again or email hello@shelnovalabs.com directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Footer CTA Banner */}
      <section id="contact" className="px-5 pb-20 pt-6 scroll-mt-24">
        <div className="snl-cta" style={{ maxWidth: 1180, marginInline: "auto" }}>
          <h2>Have an idea worth building?</h2>
          <p>Tell us what you&apos;re working on. We&apos;ll help you turn it into a product people actually use.</p>
          <div className="flex flex-wrap gap-3 mt-8">
            <button type="button" onClick={handleOpen} className="snl-btn snl-btn--light">
              Start a conversation <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a href="https://wa.me/254707605641" target="_blank" rel="noopener noreferrer" className="snl-btn snl-btn--glass">
              Chat on WhatsApp
            </a>
          </div>
          <div className="snl-cta__meta">
            <a href="mailto:hello@shelnovalabs.com" className="inline-flex items-center gap-2"><Mail className="w-4 h-4" aria-hidden="true" /> hello@shelnovalabs.com</a>
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4" aria-hidden="true" /> Nairobi, Kenya</span>
            <span className="inline-flex items-center gap-2"><Globe className="w-4 h-4" aria-hidden="true" /> Working with teams worldwide</span>
          </div>
        </div>
      </section>

      {/* Interactive Contact Form Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-snl-ink/60 backdrop-blur-md animate-in fade-in duration-200"
          onClick={handleClose}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            className="relative w-full max-w-lg bg-snl-bg-sec border border-snl-border rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-snl-border pb-4">
              <div>
                <h3 id={dialogTitleId} className="font-heading text-xl font-bold text-snl-text">
                  Start a Conversation
                </h3>
                <p className="text-xs text-snl-subtle font-mono">
                  Messages are delivered directly to hello@shelnovalabs.com
                </p>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close dialog"
                className="p-1.5 rounded-lg bg-snl-border text-snl-muted hover:text-snl-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snl-accent"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div aria-live="polite">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-heading text-xl font-bold text-snl-text">
                  Message Sent!
                </h4>
                <p className="text-snl-muted text-sm max-w-xs mx-auto">
                  Thank you for reaching out to ShelNova Labs. Your message has been sent to our team at <span className="text-snl-text font-medium">hello@shelnovalabs.com</span>. We will follow up at <span className="text-snl-text font-medium">{email}</span>.
                </p>
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                      handleClose();
                    }}
                    className="px-6 py-2.5 bg-snl-accent hover:bg-snl-accent-hover text-white rounded-full text-xs font-mono uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snl-accent"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative space-y-4">
                {/* Honeypot: hidden from people, bots tend to fill it in. */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                  <label htmlFor="modal-contact-website">Website</label>
                  <input id="modal-contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                {errorMessage && (
                  <div role="alert" className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-snl-subtle uppercase mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-snl-bg border border-snl-border rounded-xl px-4 py-3 text-sm text-snl-text placeholder-snl-subtle focus:outline-none focus:border-snl-accent focus:ring-2 focus:ring-snl-accent/30"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-snl-subtle uppercase mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-snl-bg border border-snl-border rounded-xl px-4 py-3 text-sm text-snl-text placeholder-snl-subtle focus:outline-none focus:border-snl-accent focus:ring-2 focus:ring-snl-accent/30"
                  />
                </div>

                <div>
                  <label htmlFor="contact-project" className="block text-xs font-mono text-snl-subtle uppercase mb-1.5">
                    Project Type
                  </label>
                  <select
                    id="contact-project"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full bg-snl-bg border border-snl-border rounded-xl px-4 py-3 text-sm text-snl-text focus:outline-none focus:border-snl-accent focus:ring-2 focus:ring-snl-accent/30"
                  >
                    <option>Web Application / SaaS</option>
                    <option>Mobile Application (iOS/Android)</option>
                    <option>AI System &amp; Automation</option>
                    <option>UI/UX Product Design</option>
                    <option>Full Product Engineering</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-snl-subtle uppercase mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Tell us about what you want to build, timelines, and goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-snl-bg border border-snl-border rounded-xl px-4 py-3 text-sm text-snl-text placeholder-snl-subtle focus:outline-none focus:border-snl-accent focus:ring-2 focus:ring-snl-accent/30 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-snl-accent hover:bg-snl-accent-hover disabled:opacity-50 text-white rounded-xl font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isSubmitting ? (
                    <span>Delivering Message...</span>
                  ) : (
                    <>
                      <span>Send Project Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
