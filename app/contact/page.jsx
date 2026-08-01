'use client'
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Message sent successfully! Our support team will get back to you shortly.");
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  const faqs = [
    {
      question: "How can I track my order status?",
      answer: "You can track your order by visiting the 'My Orders' section under your account dashboard, or by using the tracking code sent to your email after shipment."
    },
    {
      question: "What is your return & refund policy?",
      answer: "We offer a 30-day hassle-free return policy. If you are not satisfied with your purchase, simply request a return from your order history for a full refund."
    },
    {
      question: "How long does standard shipping take?",
      answer: "Standard domestic shipping takes 3-5 business days. Express shipping option is available at checkout for 1-2 business day delivery."
    },
    {
      question: "How do I become a seller on QuickCart?",
      answer: "Click on 'Seller Dashboard' in the top menu and register your store details to start listing and selling your products immediately."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col font-sans text-gray-900">
      <Navbar />
      
      {/* Title Section */}
      <section className="w-full px-6 md:px-16 lg:px-32 pt-8 pb-2 text-center">
        <h1 className="text-orange-600 font-bold text-xl md:text-2xl uppercase tracking-wider">
          CUSTOMER SUPPORT
        </h1>
        <p className="text-gray-500 text-xs md:text-sm mt-1.5 max-w-md mx-auto">
          We're here to assist you 24/7. Reach out through any of our channels or submit an inquiry below.
        </p>
      </section>

      {/* Support Contact Channels Grid */}
      <section className="w-full px-6 md:px-16 lg:px-32 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Channel 1: Email Support */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="inline-block px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-full mb-2">
                Fast Reply &lt; 2 hours
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Email Support</h3>
              <p className="text-sm text-gray-500 mb-3">Send us an email anytime and our team will respond swiftly.</p>
            </div>
            <a href="mailto:support@quickcart.dev" className="text-sm font-semibold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1">
              support@quickcart.dev &rarr;
            </a>
          </div>

          {/* Channel 2: Hotline Support */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="inline-block px-2.5 py-1 text-xs font-semibold text-blue-700 bg-blue-50 rounded-full mb-2">
                Mon - Fri (9am - 6pm EST)
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Customer Helpline</h3>
              <p className="text-sm text-gray-500 mb-3">Speak directly with our dedicated customer care agents.</p>
            </div>
            <a href="tel:+1234567890" className="text-sm font-semibold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1">
              +1-234-567-890 &rarr;
            </a>
          </div>

          {/* Channel 3: Corporate HQ */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:border-orange-500/30 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m3 0v-4a1 1 0 011-1h2a1 1 0 011 1v4m-4 0h4" />
                </svg>
              </div>
              <span className="inline-block px-2.5 py-1 text-xs font-semibold text-purple-700 bg-purple-50 rounded-full mb-2">
                Global Headquarters
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-1">QuickCart Operations</h3>
              <p className="text-sm text-gray-500 mb-3">123 Commerce Avenue, Suite 400, New York, NY 10001</p>
            </div>
            <span className="text-sm font-semibold text-gray-400">
              Official Hub
            </span>
          </div>

        </div>
      </section>

      {/* Form & Info Section */}
      <section className="w-full px-6 md:px-16 lg:px-32 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl border border-gray-200/80 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Send Support Ticket</h2>
            <p className="text-sm text-gray-500 mb-8">Fill out the information below and a support specialist will follow up.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                    Full Name <span className="text-orange-600">*</span>
                  </label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-gray-50/50 focus:bg-white text-sm"
                    placeholder="e.g. Jane Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                    Email Address <span className="text-orange-600">*</span>
                  </label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-gray-50/50 focus:bg-white text-sm"
                    placeholder="e.g. jane@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                  Inquiry Topic
                </label>
                <select 
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-gray-50/50 focus:bg-white text-sm"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Order Status">Order Status & Tracking</option>
                  <option value="Returns & Refunds">Returns & Refunds</option>
                  <option value="Product Issue">Product Issue or Defect</option>
                  <option value="Seller Partnership">Seller Partnership</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                  Message <span className="text-orange-600">*</span>
                </label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-gray-50/50 focus:bg-white text-sm resize-none"
                  placeholder="Describe your issue or request in detail..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 text-sm"
              >
                <span>Submit Ticket</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>

          {/* FAQ Accordion */}
          <div className="lg:col-span-5 bg-white p-8 md:p-10 rounded-2xl border border-gray-200/80 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Frequently Asked Questions</h2>
            <p className="text-sm text-gray-500 mb-6">Quick answers to common questions about orders & support.</p>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx} 
                  className="border border-gray-200/80 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left px-5 py-4 font-semibold text-gray-800 flex justify-between items-center text-sm hover:bg-gray-50/80 transition"
                  >
                    <span>{faq.question}</span>
                    <span className={`text-orange-600 transition-transform duration-200 text-lg ${openFaq === idx ? 'rotate-45' : ''}`}>
                      +
                    </span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3 bg-orange-50/20">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
