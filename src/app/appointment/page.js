"use client";

import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaStethoscope,
  FaAward,
  FaHeart,
  FaCheckCircle,
  FaStar,
  FaHospital,
} from "react-icons/fa";
import { useState } from "react";

export default function BookAppointment() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    preferredDate: "",
    message: "",
    appointmentType: "ivf-consultation",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  // ✅ UPDATED APPOINTMENT TYPES WITH IVF FOCUS
  const appointmentTypes = [
    { value: "ivf-consultation", label: "IVF Consultation", icon: "🔬", description: "First time IVF discussion" },
    { value: "fertility-checkup", label: "Fertility Checkup", icon: "❤️", description: "Complete fertility evaluation" },
    { value: "treatment-planning", label: "Treatment Planning", icon: "📋", description: "IVF/IUI treatment schedule" },
    { value: "follow-up", label: "Follow-up Visit", icon: "🔄", description: "Previous patient follow-up" },
  ];

  return (
    <>
      {/* ✅ SCHEMA MARKUP FOR MEDICAL BUSINESS */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "name": "Hajela Hospital ART & Reproductive Center",
            "description": "NABH Accredited IVF and Fertility Treatment Center in Bhopal",
            "medicalSpecialty": "Reproductive Medicine, IVF, Infertility Treatment",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bhopal",
              "addressRegion": "Madhya Pradesh"
            },
            "telephone": "+91-XXXXXXXXXX",
            "url": "https://yourwebsite.com/book-appointment",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Fertility Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "IVF Consultation"
                  }
                }
              ]
            }
          })
        }}
      />

      {/* Hero Section - SEO OPTIMIZED */}
      <section className="min-h-[50vh] bg-gradient-to-br from-blue-50 via-white to-teal-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-24 h-24 bg-blue-500 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-teal-500 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute bottom-20 left-1/3 w-28 h-28 bg-green-500 rounded-full animate-ping opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-5">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 text-sm font-medium mb-6 border border-green-200 animate-pulse">
              <FaCalendarAlt className="mr-2" />
              Start Your Parenthood Journey
            </div>

            {/* ✅ OPTIMIZED H1 WITH KEYWORDS */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Book <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">IVF Consultation</span> with Dr. Supriya Hajela
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Consult with <strong>Bhopal&apos;s leading IVF specialist</strong> at <strong>NABH Accredited Hajela Hospital</strong>. 
              Begin your successful fertility treatment journey with 14+ years of expertise.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form Section */}
            <div className="lg:col-span-2">
              {isSubmitted ? (
                <div className="bg-white rounded-2xl p-8 shadow-lg text-center border border-gray-200 animate-fade-in-up">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <FaCheckCircle className="text-2xl text-white" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Consultation Request Received!
                  </h2>
                  <p className="text-gray-600 text-lg mb-6">
                    Thank you for choosing <strong>Dr. Supriya Hajela</strong> for your fertility journey. 
                    Our team will contact you within <strong>24 hours</strong> to confirm your appointment details.
                  </p>
                  <div className="space-y-4">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-700 font-semibold">Next Steps:</p>
                      <p className="text-gray-600 text-sm mt-1">
                        We&apos;ll call you at <strong>{formData.phone}</strong> to discuss your consultation timing and preparation.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg"
                    >
                      Book Another Consultation
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 animate-fade-in-up">
                  <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-6">
                    <h2 className="text-2xl font-bold text-white">
                      Book Your IVF Consultation
                    </h2>
                    <p className="text-white/90 text-sm mt-1">
                      Fill your details to schedule appointment with Dr. Supriya Hajela
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    <div>
                      <label className="block text-gray-900 font-semibold mb-3">
                        Consultation Type
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {appointmentTypes.map((type) => (
                          <label
                            key={type.value}
                            className={`relative flex flex-col items-center p-3 border-2 rounded-xl cursor-pointer transition-all duration-300 ${formData.appointmentType === type.value
                                ? "border-blue-600 bg-blue-50"
                                : "border-gray-300 hover:border-blue-400"
                              }`}
                          >
                            <input
                              type="radio"
                              name="appointmentType"
                              value={type.value}
                              checked={
                                formData.appointmentType === type.value
                              }
                              onChange={handleChange}
                              className="absolute opacity-0"
                            />
                            <span className="text-2xl mb-2">{type.icon}</span>
                            <span className="text-sm font-medium text-center text-gray-700">
                              {type.label}
                            </span>
                            <span className="text-xs text-gray-500 text-center mt-1">
                              {type.description}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-gray-900 font-semibold">
                          Full Name *
                        </label>
                        <div className="relative">
                          <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                            placeholder="Enter your full name"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-gray-900 font-semibold">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                            placeholder="+91 XXXXXXXXXX"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-gray-900 font-semibold">
                        Email Address
                      </label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-gray-900 font-semibold">
                        Preferred Consultation Date
                      </label>
                      <div className="relative">
                        <FaCalendarAlt className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          min={new Date().toISOString().split("T")[0]}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                        />
                      </div>
                      <p className="text-gray-500 text-xs mt-1">
                        Our team will confirm the exact timing via phone call
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-gray-900 font-semibold">
                        Medical Concerns &amp; Questions
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 resize-none"
                        placeholder="Please share your fertility concerns, previous treatments, or specific questions for Dr. Supriya Hajela..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-4 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                          Submitting Request...
                        </div>
                      ) : (
                        "Request IVF Consultation"
                      )}
                    </button>
                    
                    <p className="text-gray-500 text-xs text-center">
                      By submitting, you agree to our privacy policy and consent to contact via phone/email
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* ✅ OPTIMIZED SIDEBAR - REMOVED EMERGENCY & SLOTS */}
            <div className="space-y-6">
              {/* Clinic Information - SEO OPTIMIZED */}
              <div
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 animate-fade-in-up"
                style={{ animationDelay: "100ms" }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <FaHospital className="text-blue-600 mr-2" />
                  NABH Accredited IVF Center
                </h3>
                <div className="space-y-3">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    <strong className="text-gray-900">Hajela Hospital</strong>
                    <br />
                    <strong>ART &amp; Reproductive Center</strong>
                    <br />
                    NABH Accredited Facility
                    <br />
                    Bhopal, Madhya Pradesh
                  </p>
                  <div className="space-y-2 pt-2">
                    <a
                      href="tel:+91-755-XXXXXXX"
                      className="flex items-center text-gray-700 hover:text-blue-600 transition-colors font-semibold"
                    >
                      <FaPhone className="mr-2 text-sm" />
                      +91-755-XXXXXXX
                    </a>
                    <a
                      href="mailto:info@hajelahospital.com"
                      className="flex items-center text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      <FaEnvelope className="mr-2 text-sm" />
                      info@hajelahospital.com
                    </a>
                    <div className="flex items-center text-gray-700">
                      <FaMapMarkerAlt className="mr-2 text-sm" />
                      <span className="text-sm">Bhopal Location</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Choose Dr. Supriya Hajela - SEO OPTIMIZED */}
              <div
                className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-6 text-white animate-fade-in-up"
                style={{ animationDelay: "200ms" }}
              >
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <FaAward className="mr-2" />
                  Why Choose Dr. Supriya Hajela?
                </h3>
                <div className="space-y-3">
                  {[
                    { text: "14+ Years IVF Experience", icon: "🎯" },
                    { text: "MBBS, MS, FICOG Qualified", icon: "📚" },
                    { text: "International Training", icon: "🌍" },
                    { text: "Award-Winning Specialist", icon: "🏆" },
                    { text: "Personalized Care", icon: "❤️" },
                  ].map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center text-white/90 text-sm"
                    >
                      <span className="mr-3 text-lg">{feature.icon}</span>
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Success Metrics */}
              <div
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 animate-fade-in-up"
                style={{ animationDelay: "300ms" }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <FaStar className="text-yellow-500 mr-2" />
                  Our Success Metrics
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">5000+</div>
                    <div className="text-gray-600 text-xs">IVF Cycles</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">68%</div>
                    <div className="text-gray-600 text-xs">Success Rate</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">14+</div>
                    <div className="text-gray-600 text-xs">Years Experience</div>
                  </div>
                  <div className="text-center p-3 bg-teal-50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">NABH</div>
                    <div className="text-gray-600 text-xs">Accredited</div>
                  </div>
                </div>
              </div>

              {/* Quick Consultation Info */}
              <div
                className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white animate-fade-in-up"
                style={{ animationDelay: "400ms" }}
              >
                <h3 className="text-xl font-bold mb-3 flex items-center">
                  <FaStethoscope className="mr-2" />
                  Consultation Includes
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <FaCheckCircle className="mr-2 text-white/90" />
                    <span>Fertility Assessment</span>
                  </div>
                  <div className="flex items-center">
                    <FaCheckCircle className="mr-2 text-white/90" />
                    <span>Treatment Options Discussion</span>
                  </div>
                  <div className="flex items-center">
                    <FaCheckCircle className="mr-2 text-white/90" />
                    <span>Cost &amp; Timeline Explanation</span>
                  </div>
                  <div className="flex items-center">
                    <FaCheckCircle className="mr-2 text-white/90" />
                    <span>Next Steps Guidance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}