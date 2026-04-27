"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Building, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section className="relative w-full pt-20 pb-20 bg-[#BEBEB8] flex flex-col items-center">
      <div className="container mx-auto px-6 md:px-12">
        {/* Contact Information & Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 items-start">

          {/* Left: Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.05)] w-full"
          >
            <h3 className="text-2xl font-bold text-black mb-8 border-b border-black/10 pb-4">
              Contact Details
            </h3>

            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#BEBEB8] text-black flex items-center justify-center shrink-0">
                  <MapPin size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="block font-semibold text-sm text-black/50 tracking-wider uppercase mb-1">
                    Location
                  </span>
                  <p className="text-black font-medium text-lg w-full max-w-xs">
                    Phase - 3, D-165/A, IDA Jeedimetla, Apurupa Colony, Suraram, Hyderabad, Telangana 500055
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#BEBEB8] text-black flex items-center justify-center shrink-0">
                  <Phone size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="block font-semibold text-sm text-black/50 tracking-wider uppercase mb-1">
                    Phone
                  </span>
                  <p className="text-black font-medium text-lg"> +91 9989166874    <br /> +91 4023800049
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#BEBEB8] text-black flex items-center justify-center shrink-0">
                  <Mail size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="block font-semibold text-sm text-black/50 tracking-wider uppercase mb-1">
                    Email
                  </span>
                  <p className="text-black font-medium text-lg">
                    info@excelardor.com <br /> excelardor@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#BEBEB8] text-black flex items-center justify-center shrink-0">
                  <Building size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="block font-semibold text-sm text-black/50 tracking-wider uppercase mb-1">
                    Company
                  </span>
                  <p className="text-black font-medium text-lg">
                    Excel Ardor Pvt. Ltd.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#BEBEB8] text-black flex items-center justify-center shrink-0">
                  <Clock size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="block font-semibold text-sm text-black/50 tracking-wider uppercase mb-1">
                    Working Hours
                  </span>
                  <p className="text-black font-medium text-lg">
                    Mon–Sat, 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.05)] w-full"
          >
            <h3 className="text-2xl font-bold text-black mb-8 border-b border-black/10 pb-4">
              Send us a Message
            </h3>

            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-black/70 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-[#BEBEB8]/50 border border-black/10 rounded-xl px-5 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black/30 transition-all font-medium"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-black/70 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-[#BEBEB8]/50 border border-black/10 rounded-xl px-5 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black/30 transition-all font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-black/70 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="+91-0000000000"
                    className="w-full bg-[#BEBEB8]/50 border border-black/10 rounded-xl px-5 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black/30 transition-all font-medium"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-black/70 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    placeholder="Engineering Inquiry"
                    className="w-full bg-[#BEBEB8]/50 border border-black/10 rounded-xl px-5 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black/30 transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-black/70 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="How can we help you..."
                  className="w-full bg-[#BEBEB8]/50 border border-black/10 rounded-xl px-5 py-3.5 text-black placeholder:text-black/30 focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black/30 transition-all font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full md:w-auto self-start bg-transparent text-black px-10 py-4 rounded-xl font-bold tracking-widest uppercase border border-black/20 hover:border-black/50 hover:scale-[1.02] hover:-translate-y-0.5 transition-all active:scale-95"
              >
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>

      {/* Embedded Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.4 }}
        className="container mx-auto px-6 md:px-12 mt-16 w-full"
      >
        {/* <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.05)] border-4 border-white">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d121799.30825707765!2d78.36184144342526!3d17.47271404107406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb909c258d4aed%3A0xe7261a8cc3992b!2sBalanagar%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1703248384813!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Excel Ardor Location Map"
          ></iframe>
        </div> */}
      </motion.div>
    </section>
  );
}
