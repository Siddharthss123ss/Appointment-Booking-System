import { FaBaby, FaSyringe, FaSnowflake, FaUserMd, FaHeartbeat, FaClinicMedical, FaBullseye, FaStar, FaTrophy, FaShieldAlt, FaDna, FaRobot, FaStethoscope } from "react-icons/fa";

export const metadata = {
  title: "IVF, ICSI, IUI, PGT & Fertility Treatments in Bhopal | Dr. Supriya Hajela",
  description: "Advanced fertility services by Dr. Supriya Hajela — IVF, ICSI, IUI, PGT, AI Semen Analysis, High Risk Obstetrics at NABH Accredited Hajela Hospital, Bhopal, MP.",
  keywords: "IVF treatment Bhopal, ICSI IUI services Bhopal, PGT testing MP, AI semen analysis, high risk pregnancy Bhopal, fertility specialist MP, best IVF center Madhya Pradesh",
  openGraph: {
    title: "Advanced Fertility Services - Dr. Supriya Hajela | Best IVF Specialist in Bhopal, MP",
    description: "Comprehensive fertility treatments including IVF, ICSI, IUI, PGT, AI Semen Analysis & High Risk Obstetrics at NABH accredited centre",
    type: "website",
  },
};

export default function Services() {
  const services = [
    {
      title: "IVF Treatment",
      desc: "In-vitro fertilization with advanced techniques under Dr. Supriya Hajela's expertise at NABH accredited centre in Bhopal.",
      icon: FaBaby,
      features: ["Advanced Lab Technology", "High Success Rates", "Personalized Protocols", "NABH Standards"],
      color: "from-pink-400 to-pink-600"
    },
    {
      title: "ICSI & IUI",
      desc: "Advanced male infertility procedures ensuring high success rates and personalized care in Central India.",
      icon: FaSyringe,
      features: ["Male Infertility Focus", "High Precision", "Quality Control", "Expert Embryologists"],
      color: "from-blue-400 to-blue-600"
    },
    {
      title: "PGT Testing",
      desc: "Preimplantation Genetic Testing for embryo screening to ensure healthy pregnancies and reduce genetic disorders.",
      icon: FaDna,
      features: ["Genetic Disorder Screening", "Chromosomal Analysis", "Healthy Embryo Selection", "Higher Success Rates"],
      color: "from-indigo-400 to-indigo-600"
    },
    {
      title: "Fertility Preservation",
      desc: "Egg & embryo freezing using latest vitrification technology for future family planning in Bhopal.",
      icon: FaSnowflake,
      features: ["Egg Freezing", "Embryo Banking", "Vitrification Tech", "Long-term Storage"],
      color: "from-cyan-400 to-cyan-600"
    },
    {
      title: "AI Semen Analysis",
      desc: "Advanced AI-powered semen analysis for accurate male fertility assessment and treatment planning.",
      icon: FaRobot,
      features: ["AI Technology", "High Accuracy", "Detailed Reports", "Personalized Treatment"],
      color: "from-teal-400 to-teal-600"
    },
    {
      title: "Minimal Invasive Surgery",
      desc: "Laparoscopic & hysteroscopic procedures with fellowship-trained precision and faster recovery.",
      icon: FaUserMd,
      features: ["Faster Recovery", "Minimal Scarring", "High Precision", "Advanced Equipment"],
      color: "from-green-400 to-green-600"
    },
    {
      title: "High Risk Obstetrics",
      desc: "Specialized care for high-risk pregnancies with advanced monitoring and expert management in Bhopal.",
      icon: FaStethoscope,
      features: ["High Risk Pregnancy Care", "Advanced Fetal Monitoring", "Expert Management", "24/7 Emergency Care"],
      color: "from-red-400 to-red-600"
    },
    {
      title: "PCOS Management",
      desc: "Comprehensive PCOS treatment by Scientific Committee Member – PCOS Society of India.",
      icon: FaHeartbeat,
      features: ["Hormonal Balance", "Lifestyle Guidance", "Ovulation Induction", "Long-term Care"],
      color: "from-purple-400 to-purple-600"
    },
    {
      title: "Ovulation Induction",
      desc: "Medicated cycles with close monitoring and customized treatment protocols for optimal results.",
      icon: FaClinicMedical,
      features: ["Customized Protocols", "Close Monitoring", "Optimal Timing", "High Success"],
      color: "from-orange-400 to-orange-600"
    },
  ];

  const stats = [
    { number: "17000+", label: "Successful Treatments", icon: <FaBullseye /> },
    { number: "70%", label: "Patient Satisfaction", icon: <FaStar /> },
    { number: "14+", label: "Years Experience", icon: <FaTrophy /> },
    { number: "NABH", label: "Accredited Centre", icon: <FaShieldAlt /> },
  ];

  const specialFeatures = [
    {
      title: "NABH Accredited Lab",
      description: "First IVF centre in Central India with NABH accreditation ensuring highest quality standards"
    },
    {
      title: "Advanced Technology",
      description: "Equipped with latest AI-powered diagnostic tools and genetic testing facilities"
    },
    {
      title: "Expert Team",
      description: "Led by Dr. Supriya Hajela with 14+ years experience in reproductive medicine"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-[60vh] bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-24 h-24 bg-pink-200 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-blue-200 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/3 w-28 h-28 bg-green-200 rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-5">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-sm font-medium mb-6">
              <FaClinicMedical className="mr-2" />
              Advanced Fertility Care in Bhopal, MP
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Our <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Medical Services</span>
            </h1>

            <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Comprehensive fertility treatments and reproductive healthcare services with
              cutting-edge technology at NABH Accredited Hajela Hospital, Bhopal - Best IVF Center in Madhya Pradesh.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="text-3xl mb-3 flex justify-center text-pink-500">{stat.icon}</div>
                <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-pink-500">Hajela Hospital</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Leading fertility center in Madhya Pradesh with advanced technology and expert care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialFeatures.map((feature, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaShieldAlt className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive <span className="text-pink-500">Fertility Treatments</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              State-of-the-art reproductive medicine services with personalized care plans
              and the latest medical technology in Bhopal, Madhya Pradesh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border-l-4 border-pink-500"
              >
                <div className="absolute -top-4 -right-4">
                  <div className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="text-white text-2xl" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-pink-500 transition-colors duration-300 pr-16">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-4">{service.desc}</p>

                <div className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-pink-500 rounded-full mr-3"></div>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <button className="text-pink-500 text-sm font-semibold hover:underline group-hover:translate-x-1 transition-transform duration-300">
                    Learn More →
                  </button>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Consult with Dr. Supriya Hajela - Best IVF Specialist in Bhopal, MP
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/book-appointment" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-pink-600 font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <FaClinicMedical className="mr-3" /> Book Consultation
            </a>
            <a 
              href="tel:+917551234567" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-pink-600 transition-all duration-300"
            >
              <FaUserMd className="mr-3" /> Call Now
            </a>
          </div>
        </div>
      </section>

      {/* Schema Markup for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalOrganization",
            "name": "Hajela Hospital",
            "description": "NABH Accredited IVF and Fertility Centre in Bhopal, Madhya Pradesh offering advanced fertility treatments",
            "url": "https://www.hajelahospital.com/services",
            "medicalSpecialty": "Reproductive Medicine",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Fertility Services in Bhopal",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "IVF Treatment",
                    "description": "In-vitro fertilization with advanced techniques"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "PGT Testing",
                    "description": "Preimplantation Genetic Testing for embryo screening"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "AI Semen Analysis",
                    "description": "Advanced AI-powered semen analysis"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "High Risk Obstetrics",
                    "description": "Specialized care for high-risk pregnancies"
                  }
                }
              ]
            },
            "areaServed": {
              "@type": "State",
              "name": "Madhya Pradesh"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bhopal",
              "addressRegion": "Madhya Pradesh",
              "addressCountry": "IN"
            }
          })
        }}
      />
    </>
  );
}