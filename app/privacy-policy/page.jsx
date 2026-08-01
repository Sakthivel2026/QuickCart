'use client'
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-gray-800">
      <Navbar />

      {/* Header Banner */}
      <section className="w-full px-6 md:px-16 lg:px-32 py-10 text-center">
        <div className="bg-[#E6E9F2] py-12 md:py-16 px-6 md:px-14 rounded-xl flex flex-col items-center justify-center">
          <p className="text-orange-600 font-medium mb-3 uppercase tracking-wider text-sm">
            Legal Information
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            At QuickCart, we value your trust and are committed to protecting your personal information.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full px-6 md:px-16 lg:px-32 py-10 max-w-5xl mx-auto flex-grow">
        <div className="space-y-10 text-gray-700 leading-relaxed">
          
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 border-b pb-2">
              1. Information We Collect
            </h2>
            <p className="mb-3">
              We collect information to provide better services to all our users. The types of information we collect include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 pl-4">
              <li><strong className="text-gray-800">Personal Information:</strong> Name, email address, phone number, shipping and billing addresses provided during account creation or checkout.</li>
              <li><strong className="text-gray-800">Payment Data:</strong> Secure payment transaction details handled safely via our encrypted payment gateways.</li>
              <li><strong className="text-gray-800">Usage Information:</strong> Data about your interactions with our website, products viewed, and preferences.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 border-b pb-2">
              2. How We Use Your Information
            </h2>
            <p className="mb-3">
              We use the collected information for various business purposes, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 pl-4">
              <li>Processing, fulfilling, and managing your orders and deliveries.</li>
              <li>Sending order updates, shipping notifications, and customer support messages.</li>
              <li>Improving customer experience, website performance, and product offerings.</li>
              <li>Ensuring security, preventing fraud, and maintaining platform integrity.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 border-b pb-2">
              3. Information Sharing and Disclosure
            </h2>
            <p>
              QuickCart does not sell or rent your personal information to third parties. We share data only with trusted service providers who assist us in operating our website, conducting our business, or serving our users (such as logistics partners and payment processors), strictly under confidentiality agreements.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 border-b pb-2">
              4. Data Security
            </h2>
            <p>
              We implement industry-standard security measures, including SSL encryption and secure server protocols, to safeguard your personal information against unauthorized access, alteration, disclosure, or destruction.
            </p>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 border-b pb-2">
              5. Your Rights & Choices
            </h2>
            <p className="mb-3">
              You have rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 pl-4">
              <li>Access, update, or delete your personal account details at any time.</li>
              <li>Opt-out of promotional email communications via the unsubscribe link.</li>
              <li>Contact us to request details regarding the data we hold about you.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3 border-b pb-2">
              6. Contact Us
            </h2>
            <p>
              If you have any questions or concerns about our Privacy Policy or data practices, please reach out to us:
            </p>
            <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-100 text-sm space-y-1.5">
              <p><strong className="text-gray-900">Email:</strong> sakthivel.wrk@gmail.com</p>
              <p><strong className="text-gray-900">Phone:</strong> +91 6369353003</p>
              <p><strong className="text-gray-900">Platform:</strong> QuickCart Support</p>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
