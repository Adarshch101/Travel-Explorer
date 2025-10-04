import React from "react";
import { useTheme } from "../context/ThemeContext";

const About = () => {
  const { isDark } = useTheme();
  return (
    <section id="about" className="py-20 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className={`rounded-3xl p-10 border backdrop-blur shadow-xl hover:shadow-2xl transition-transform duration-300 hover:-translate-y-1 ${
          isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white/80 border-slate-200'
        }`}>
          <h2 className={`float-slow text-4xl font-extrabold text-center mb-3 ${isDark ? 'text-indigo-200' : 'text-indigo-700'}`}>About Us</h2>
          <div className={`mx-auto mb-8 h-1 w-24 rounded-full ${isDark ? 'bg-indigo-400/60' : 'bg-indigo-600/70'}`}></div>
          <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} leading-relaxed text-lg text-center max-w-3xl mx-auto`}>
            Travel Explorer is your go-to platform for discovering breathtaking destinations across the globe. From cultural immersions and natural wonders to vibrant city breaks, we curate guides and recommendations to help you plan the perfect trip.
          </p>

          {/* Feature cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[{
              icon: '🗺️', title: 'Curated Guides', desc: 'Handpicked itineraries for every travel style.'
            }, {
              icon: '⭐', title: 'Trusted Reviews', desc: 'Ratings and insights from seasoned travelers.'
            }, {
              icon: '💸', title: 'Smart Savings', desc: 'Flexible plans with transparent pricing.'
            }].map((f) => (
              <div key={f.title} className={`tilt-on-hover rounded-2xl p-6 border shadow ${isDark ? 'bg-slate-800/80 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'}`}>
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="text-xl font-semibold">{f.title}</h3>
                <p className={`${isDark ? 'text-slate-300' : 'text-slate-600'} mt-1`}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;