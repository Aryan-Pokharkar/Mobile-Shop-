import React from "react";
import { useLanguage } from "../context/LanguageContext";
import translations from "../utils/translations";

export default function Footer() {
  const { language, setLanguage } = useLanguage();
  const languageOptions = [
    { value: "en", label: "English" },
    { value: "hi", label: "हिंदी" },
    { value: "mr", label: "मराठी" },
  ];

  const t = translations[language] || translations.en;

  return (
    <footer className="bg-gray-900 text-white py-10 mt-10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-sm text-gray-300">
        {/* Brand Info */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-3">{t.brand}</h2>
          <p className="leading-relaxed">
            {t.brandDesc}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-3">{t.quickLinks}</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white transition duration-300">{t.home}</a></li>
            <li><a href="/login" className="hover:text-white transition duration-300">{t.login}</a></li>
            <li><a href="/profile" className="hover:text-white transition duration-300">{t.profile}</a></li>
          </ul>
        </div>

        {/* Social Icons and Language Selector */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-3">{t.connect}</h2>
          <div className="flex space-x-4 mb-4">
            {[
              { icon: "facebook-new", alt: "Facebook" },
              { icon: "instagram-new", alt: "Instagram" },
              { icon: "twitter", alt: "Twitter" },
            ].map(({ icon, alt }) => (
              <button
                key={alt}
                type="button"
                aria-label={alt}
                className="group focus:outline-none"
              >
                <div className="p-2 rounded-full bg-gray-800 hover:bg-white transition duration-300 transform group-hover:scale-110 cursor-pointer">
                  <img
                    src={`https://img.icons8.com/ios-filled/24/000000/${icon}.png`}
                    alt={alt}
                    className="w-5 h-5 group-hover:invert"
                  />
                </div>
              </button>
            ))}
          </div>
          {/* Language Selector */}
          <div className="mt-2">
            <label htmlFor="language-select" className="block mb-1 text-gray-400">{t.selectLanguage}</label>
            <select
              id="language-select"
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className="bg-gray-800 text-white px-3 py-2 rounded focus:outline-none focus:ring focus:border-blue-500"
            >
              {languageOptions.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 mt-8 text-xs tracking-wide">
        &copy; 2025 {t.brand}. {t.copyright}
      </div>
    </footer>
  );
}
