import React from "react";
import { ChevronUpIcon } from "@heroicons/react/24/outline";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const quickLinks = ["home", "about", "services", "lessons"];
  const services = [
    "One-on-One Tutoring",
    "Group Classes",
    "IELTS Preparation",
    "Business English",
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: "./images/fb-thumb.png",
      color: "hover:bg-blue-600",
    },
    {
      name: "GitHub",
      icon: "./images/github-thumb.png",
      color: "hover:bg-gray-700",
    },
    {
      name: "YouTube",
      icon: "./images/youtube-thumb.png",
      color: "hover:bg-red-600",
    },
    {
      name: "Instagram",
      icon: "./images/instagram-thumb.png",
      color: "hover:bg-pink-600",
    },
  ];

  const contactInfo = [
    "📧 rashida@englishjanala.com",
    "📱 +880 1234-567890",
    "📍 Dhaka, Bangladesh",
    "🕒 Mon-Sat: 9AM-8PM",
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6" data-aos="fade-up">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
                <img
                  src="./images/logo.png"
                  alt="English Janala Logo"
                  className="w-8 h-8"
                />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-xl font-bold font-display">English</span>
                <span className="text-xl font-bold font-bangla text-indigo-400">
                  জানালা
                </span>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Empowering students to achieve English fluency through
              personalized, interactive, and effective teaching methods.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center ${social.color} transition-all transform hover:scale-110`}
                  title={social.name}
                  data-aos="zoom-in"
                  data-aos-delay={200 + index * 100}
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-5 h-5"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div data-aos="fade-up" data-aos-delay="200">
            <h4 className="text-lg font-bold font-display mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((section, index) => (
                <li
                  key={section}
                  data-aos="fade-right"
                  data-aos-delay={400 + index * 100}
                >
                  <button
                    onClick={() => scrollToSection(section)}
                    className="text-gray-400 hover:text-white transition-colors capitalize"
                  >
                    {section}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div data-aos="fade-up" data-aos-delay="400">
            <h4 className="text-lg font-bold font-display mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li
                  key={index}
                  data-aos="fade-right"
                  data-aos-delay={600 + index * 100}
                >
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div data-aos="fade-up" data-aos-delay="600">
            <h4 className="text-lg font-bold font-display mb-6">Contact</h4>
            <div className="space-y-3">
              {contactInfo.map((contact, index) => (
                <p
                  key={index}
                  className="text-gray-400"
                  data-aos="fade-left"
                  data-aos-delay={800 + index * 100}
                >
                  {contact}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          className="border-t border-gray-800 mt-12 pt-8"
          data-aos="fade-up"
          data-aos-delay="1000"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400">
              © {currentYear} English Janala. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                data-aos="fade-up"
                data-aos-delay="1200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                data-aos="fade-up"
                data-aos-delay="1300"
              >
                Terms of Service
              </a>
              <button
                onClick={scrollToTop}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-2 rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-110"
                title="Back to top"
                data-aos="zoom-in"
                data-aos-delay="1400"
              >
                <ChevronUpIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
