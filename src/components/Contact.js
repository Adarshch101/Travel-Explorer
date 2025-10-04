import React from "react";
import { useTheme } from "../context/ThemeContext";

const Contact = () => {
  const { isDark } = useTheme();
  return (
    <section id="contact" className="py-20 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className={`rounded-3xl p-10 border backdrop-blur shadow-xl hover:shadow-2xl transition-transform duration-300 hover:-translate-y-1 text-center ${
          isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white/80 border-slate-200'
        }`}>
          <h2 className={`float-slow text-4xl font-extrabold mb-3 ${isDark ? 'text-indigo-200' : 'text-indigo-700'}`}>Contact Us</h2>
          <div className={`mx-auto mb-6 h-1 w-24 rounded-full ${isDark ? 'bg-indigo-400/60' : 'bg-indigo-600/70'}`}></div>
          <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} mb-8`}>
            Have questions or need travel advice? Reach out to us anytime!
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <a href="mailto:support@travelexplorer.com" className={`tilt-on-hover rounded-2xl p-6 border shadow flex flex-col items-center ${isDark ? 'bg-slate-800/80 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`}>
              <div className="text-3xl">📧</div>
              <div className="mt-2 font-semibold">Email</div>
              <div className={`${isDark ? 'text-slate-300' : 'text-slate-600'} text-sm`}>support@travelexplorer.com</div>
            </a>
            <a href="tel:+1234567890" className={`tilt-on-hover rounded-2xl p-6 border shadow flex flex-col items-center ${isDark ? 'bg-slate-800/80 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`}>
              <div className="text-3xl">📞</div>
              <div className="mt-2 font-semibold">Phone</div>
              <div className={`${isDark ? 'text-slate-300' : 'text-slate-600'} text-sm`}>+1 234 567 890</div>
            </a>
            <a href="#" className={`tilt-on-hover rounded-2xl p-6 border shadow flex flex-col items-center ${isDark ? 'bg-slate-800/80 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`}>
              <div className="text-3xl">💬</div>
              <div className="mt-2 font-semibold">Live Chat</div>
              <div className={`${isDark ? 'text-slate-300' : 'text-slate-600'} text-sm`}>Chat with our team</div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;