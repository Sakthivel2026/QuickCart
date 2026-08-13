'use client'
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  // ── Existing form submission logic preserved unchanged ──
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    toast.success("Support ticket submitted! Reference ID: #TK-" + Math.floor(100000 + Math.random() * 900000));
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  const faqs = [
    {
      question: "How can I track my order?",
      answer: "Log into your account and visit 'My Orders' to see real-time shipment status. Tracking details are also sent via email once your order is dispatched."
    },
    {
      question: "What is your return & refund policy?",
      answer: "We offer a 30-day return guarantee. Submit a return request from your account dashboard for a full refund. Refunds are processed within 3–5 business days."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard delivery takes 3–5 business days. Express options are available at checkout."
    },
    {
      question: "How do I become a seller on QuickCart?",
      answer: "Click 'Seller Dashboard' in the navbar and complete your vendor registration to start listing products."
    },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col text-gray-700">
      <Navbar />

      {/* Page Header */}
      <section className="px-6 md:px-16 lg:px-32 pt-14 pb-10 border-b border-gray-100">
        <h1 className="text-3xl font-semibold text-gray-900">Contact Us</h1>
        <p className="mt-2 text-sm text-gray-500 max-w-xl">
          Have a question about your order, payment, or delivery? Send us a message and our support team will get back to you.
        </p>
      </section>

      <div className="flex-1 px-6 md:px-16 lg:px-32 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* ── Left: Contact Info + Form ── */}
          <div className="lg:col-span-7 space-y-8">

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="mailto:sakthivel.wrk@gmail.com"
                className="flex items-start gap-4 p-5 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Email Support</p>
                  <p className="text-sm font-medium text-gray-800 mt-0.5">sakthivel.wrk@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+916369353003"
                className="flex items-start gap-4 p-5 rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Customer Support</p>
                  <p className="text-sm font-medium text-gray-800 mt-0.5">+91 6369353003</p>
                  <p className="text-xs text-gray-400">Mon – Fri, 9am – 6pm</p>
                </div>
              </a>
            </div>

            {/* Support Form */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">Send us a message</h2>
              <p className="text-sm text-gray-500 mb-6">We typically respond within 2 hours on business days.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Name <span className="text-orange-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-sm text-gray-900 placeholder:text-gray-400 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">
                      Email <span className="text-orange-600">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-sm text-gray-900 placeholder:text-gray-400 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Inquiry Topic</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-sm text-gray-800 bg-white transition"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Order Status">Order Status & Tracking</option>
                    <option value="Returns & Refunds">Returns & Refunds</option>
                    <option value="Product Issue">Product Issue or Defect</option>
                    <option value="Seller Partnership">Seller Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">
                    Message <span className="text-orange-600">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your issue in detail. Include your order ID if relevant."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 outline-none text-sm text-gray-900 placeholder:text-gray-400 resize-none transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 rounded-lg transition text-sm flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Submitting…
                    </>
                  ) : (
                    'Submit Support Ticket'
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* ── Right: FAQ ── */}
          <div className="lg:col-span-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">Frequently Asked Questions</h2>
            <p className="text-sm text-gray-500 mb-6">Quick answers to common questions.</p>

            <div className="space-y-2">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border transition-all ${isOpen ? 'border-orange-200 bg-orange-50/30' : 'border-gray-200 bg-white'}`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full text-left px-5 py-4 flex justify-between items-center gap-4 text-sm font-medium text-gray-800 hover:text-orange-600 transition cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <span className={`shrink-0 text-lg font-bold transition-transform duration-200 ${isOpen ? 'text-orange-600 rotate-45' : 'text-gray-400'}`}>
                        +
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-orange-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
