import React from "react";
import { Link } from "react-router-dom";
import { useTravel } from "../context/TravelContext";
import { useTheme } from "../context/ThemeContext";

function Home() {
  const { destinations } = useTravel();
  const { isDark } = useTheme();
  const continents = [...new Set(destinations.map((d) => d.continent))];

  // compute country counts per continent
  const countryCounts = destinations.reduce((acc, d) => {
    const c = d.continent;
    const country = d.country || "Unknown";
    if (!acc[c]) acc[c] = new Set();
    acc[c].add(country);
    return acc;
  }, {});

  // plans config: base price per day per continent
  const basePerDay = {
    "Asia": 120,
    "Europe": 200,
    "North America": 180,
    "South America": 140,
    "Africa": 130,
    "Australia": 190,
  };
  const planDays = [3, 5, 7, 10, 14];
  const discountForDays = (days) => Math.min(days, 30); // e.g., 7 days => 7% off
  const formatCurrency = (n) => new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(n);

  // state for mobile/tablet plan selection per continent
  const [selectedPlans, setSelectedPlans] = React.useState({});
  const getSelectedDays = (continent) => selectedPlans[continent] ?? planDays[0];
  const setSelectedDays = (continent, days) => setSelectedPlans((s) => ({ ...s, [continent]: days }));

  // gradient map per continent card
  const gradientMap = {
    'Asia': 'bg-gradient-to-r from-fuchsia-500 via-pink-500 to-rose-500',
    'Europe': 'bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-500',
    'North America': 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500',
    'South America': 'bg-gradient-to-r from-amber-500 via-orange-500 to-red-500',
    'Africa': 'bg-gradient-to-r from-yellow-500 via-lime-500 to-emerald-500',
    'Australia': 'bg-gradient-to-r from-purple-500 via-violet-500 to-fuchsia-500',
  };
  const defaultGradient = 'bg-gradient-to-r from-indigo-500 to-purple-500';

  return (
    <>
      <section id="explore" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-24">
        <h2
          className={`reveal float-slow text-4xl font-extrabold text-center mb-3 ${
            isDark ? 'text-indigo-200' : 'text-indigo-700'
          } bg-clip-text`}
        >
          Explore by Continent
        </h2>
        <div className={`mx-auto mb-12 h-1 w-24 rounded-full ${isDark ? 'bg-indigo-400/60' : 'bg-indigo-600/70'}`}></div>
        <div className="grid gap-8 md:grid-cols-3">
          {continents.map((continent) => (
            <Link
              key={continent}
              to={`/continent/${continent}`}
              className={`reveal tilt-on-hover ${gradientMap[continent] || defaultGradient} text-white p-10 rounded-2xl shadow-lg hover:scale-105 transition transform text-center ring-0 hover:ring-2 hover:ring-white/40`}
            >
              <h3 className="text-2xl font-semibold">{continent}</h3>
              <p className="mt-2 text-sm opacity-90">
                Discover amazing destinations in {continent}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs bg-white/20 px-3 py-1 rounded-full">
                <span className="font-semibold">
                  {countryCounts[continent] ? countryCounts[continent].size : 0}
                </span>
                <span>countries</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Plans section */}
      <section id="plans" className="max-w-7xl mx-auto px-6 py-10">
        <h2
          className={`reveal float-slow text-3xl font-extrabold text-center mb-3 ${
            isDark ? 'text-indigo-200' : 'text-indigo-700'
          }`}
        >
          Flexible Plans by Continent
        </h2>
        <div className={`mx-auto mb-10 h-1 w-20 rounded-full ${isDark ? 'bg-indigo-400/60' : 'bg-indigo-600/70'}`}></div>
        <div className="space-y-12">
          {continents.map((continent) => (
            <div key={continent} className="reveal">
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-2xl font-semibold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{continent}</h3>
                <Link
                  to={`/continent/${continent}`}
                  className={`text-sm ${isDark ? 'text-indigo-300 hover:text-indigo-200' : 'text-indigo-700 hover:text-indigo-800'}`}
                >
                  View destinations →
                </Link>
              </div>
              {/* Mobile/Tablet: dropdown select and single plan card */}
              <div className="md:hidden space-y-4">
                <div className="flex items-center gap-3">
                  <label htmlFor={`plan-select-${continent}`} className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Choose plan</label>
                  <select
                    id={`plan-select-${continent}`}
                    value={getSelectedDays(continent)}
                    onChange={(e) => setSelectedDays(continent, Number(e.target.value))}
                    className={`rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 border ${isDark ? 'bg-slate-800 text-slate-100 border-slate-600' : 'bg-white text-slate-900 border-slate-300'}`}
                  >
                    {planDays.map((d) => (
                      <option key={d} value={d}>{d} Days</option>
                    ))}
                  </select>
                </div>
                {(() => {
                  const days = getSelectedDays(continent);
                  const base = basePerDay[continent] ?? 150;
                  const discount = discountForDays(days);
                  const original = base * days;
                  const final = Math.round(original * (1 - discount / 100));
                  return (
                    <div className={`tilt-on-hover rounded-2xl shadow hover:shadow-lg transition p-5 flex flex-col ${
                        isDark ? 'bg-slate-800 text-slate-100 border border-slate-700' : 'bg-white text-slate-900 border border-slate-200'
                      }`}>
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold">{days}-Day Plan</h4>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${isDark ? 'bg-emerald-900/40 text-emerald-300' : 'bg-emerald-100 text-emerald-700'}`}>
                          {discount}% OFF
                        </span>
                      </div>
                      <p className={`text-sm mt-1 ${isDark ? 'text-slate-300/80' : 'text-slate-600'}`}>Base ${base}/day</p>
                      <div className="mt-4">
                        <div className={`text-2xl font-bold ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>{formatCurrency(final)}</div>
                        <div className={`text-xs line-through ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>{formatCurrency(original)}</div>
                      </div>
                      <ul className={`mt-4 text-sm space-y-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        <li>• Hotel + Local transfers</li>
                        <li>• Guided highlights</li>
                        <li>• Flexible add-ons</li>
                      </ul>
                      <Link
                        to={`/continent/${continent}`}
                        className={`mt-5 inline-block text-center w-full font-medium py-2 rounded-lg btn-glow ${isDark ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white ring-1 ring-indigo-300/30'}`}
                      >
                        Explore {continent}
                      </Link>
                    </div>
                  );
                })()}
              </div>

              {/* Desktop: grid of all plans */}
              <div className="hidden md:grid gap-6 md:grid-cols-3 lg:grid-cols-5">
                {planDays.map((days) => {
                  const base = basePerDay[continent] ?? 150;
                  const discount = discountForDays(days);
                  const original = base * days;
                  const final = Math.round(original * (1 - discount / 100));
                  return (
                    <div
                      key={`${continent}-${days}`}
                      className={`tilt-on-hover rounded-2xl shadow hover:shadow-lg transition p-5 flex flex-col ${
                        isDark ? 'bg-slate-800 text-slate-100 border border-slate-700' : 'bg-white text-slate-900 border border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold">{days}-Day Plan</h4>
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${isDark ? 'bg-emerald-900/40 text-emerald-300' : 'bg-emerald-100 text-emerald-700'}`}>
                          {discount}% OFF
                        </span>
                      </div>
                      <p className={`text-sm mt-1 ${isDark ? 'text-slate-300/80' : 'text-slate-600'}`}>Base ${base}/day</p>
                      <div className="mt-4">
                        <div className={`text-2xl font-bold ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>{formatCurrency(final)}</div>
                        <div className={`text-xs line-through ${isDark ? 'text-slate-400' : 'text-slate-400'}`}>{formatCurrency(original)}</div>
                      </div>
                      <ul className={`mt-4 text-sm space-y-1 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                        <li>• Hotel + Local transfers</li>
                        <li>• Guided highlights</li>
                        <li>• Flexible add-ons</li>
                      </ul>
                      <Link
                        to={`/continent/${continent}`}
                        className={`mt-5 inline-block text-center w-full font-medium py-2 rounded-lg btn-glow ${isDark ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-indigo-600 hover:bg-indigo-500 text-white ring-1 ring-indigo-300/30'}`}
                      >
                        Explore {continent}
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
