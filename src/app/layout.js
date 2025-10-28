import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

const geistSans = Geist({ 
  variable: "--font-geist-sans", 
  subsets: ["latin"],
  display: 'swap',
  preload: true
});

const geistMono = Geist_Mono({ 
  variable: "--font-geist-mono", 
  subsets: ["latin"],
  display: 'swap'
});

export const metadata = {
  title: "Dr. Supriya Hajela | Best IVF & Fertility Specialist in Bhopal | Hajela Hospital",
  description: "Dr. Supriya Hajela - Award-winning IVF Specialist with 14+ years experience. NABH Accredited IVF Centre in Bhopal offering advanced fertility treatments, ICSI, IUI & laparoscopic surgeries.",
  keywords: [
    "IVF Specialist Bhopal", "Best IVF Doctor in Bhopal", "Fertility Treatment India", 
    "Dr Supriya Hajela", "Hajela Hospital Bhopal", "ICSI IUI IVF Clinic Bhopal",
    "Infertility Specialist", "Fertility Preservation", "PCOS Treatment Bhopal",
    "IVF Cost Bhopal", "Test Tube Baby Center", "Fertility Doctor Near Me"
  ],
  authors: [{ name: "Dr. Supriya Hajela" }],
  creator: "Hajela Hospital",
  publisher: "Hajela Hospital",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.hajelahospital.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Dr. Supriya Hajela | IVF & Fertility Specialist – Hajela Hospital Bhopal",
    description: "Award-winning IVF and Fertility Specialist with 14+ years of expertise. NABH Accredited Centre offering personalized fertility care in Bhopal.",
    url: "https://www.hajelahospital.com",
    siteName: "Hajela Hospital",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Supriya Hajela - IVF Specialist Bhopal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Supriya Hajela | Best IVF Specialist in Bhopal",
    description: "Award-winning IVF & Fertility Specialist at NABH Accredited Hajela Hospital",
    images: ["/twitter-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification',
    yahoo: 'your-yahoo-verification',
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    name: 'Hajela Hospital',
    description: 'NABH Accredited IVF and Fertility Centre in Bhopal',
    url: 'https://www.hajelahospital.com',
    logo: 'https://www.hajelahospital.com/logo.png',
    telephone: '+91-XXXXXXXXXX',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Your Hospital Address',
      addressLocality: 'Bhopal',
      addressRegion: 'Madhya Pradesh',
      postalCode: '462001',
      addressCountry: 'IN'
    },
    medicalSpecialty: 'Reproductive Medicine',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Fertility Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'IVF Treatment'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'IUI Services'
          }
        }
      ]
    }
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 scroll-smooth`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}