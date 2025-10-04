import React from "react";
import { useParams } from "react-router-dom";
import { useTravel } from "../context/TravelContext";
import { useTheme } from "../context/ThemeContext";

function CountryPage() {
  const { continentName, countryName } = useParams();
  const { destinations } = useTravel();
  const { isDark } = useTheme();
  const places = destinations.filter(
    (d) => d.continent === continentName && d.country === countryName
  );

  // filters
  const [query, setQuery] = React.useState("");
  const [minRating, setMinRating] = React.useState(0);
  const filtered = places.filter(
    (dest) =>
      (dest.name.toLowerCase().includes(query.toLowerCase()) ||
        dest.description.toLowerCase().includes(query.toLowerCase())) &&
      dest.rating >= minRating
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <header className="mb-6 text-center">
        <h1 className={`float-slow text-4xl font-extrabold ${isDark ? 'text-indigo-200' : 'text-indigo-700'}`}>
          {countryName}
        </h1>
        <div className={`mx-auto mt-3 mb-4 h-1 w-24 rounded-full ${isDark ? 'bg-indigo-400/60' : 'bg-indigo-600/70'}`}></div>
        <p className={`${isDark ? 'text-slate-300' : 'text-slate-700'} mt-2`}>
          Places in {countryName}, {continentName}
        </p>
      </header>
      {/* Filters */}
      <div className="reveal flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-10">
        <div className="flex-1">
          <label htmlFor="search-country-places" className="sr-only">Search places</label>
          <input
            id="search-country-places"
            type="text"
            placeholder="Search by place or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`w-full rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 border ${
              isDark ? 'bg-slate-800 text-slate-100 placeholder-slate-400 border-slate-600' : 'bg-white text-slate-900 placeholder-slate-400 border-slate-300'
            }`}
          />
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="minRating" className={`text-sm ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>Min rating</label>
          <select
            id="minRating"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className={`rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 border ${
              isDark ? 'bg-slate-800 text-slate-100 border-slate-600' : 'bg-white text-slate-900 border-slate-300'
            }`}
          >
            <option value={0}>All</option>
            <option value={4.0}>4.0+</option>
            <option value={4.5}>4.5+</option>
            <option value={4.8}>4.8+</option>
          </select>
        </div>
      </div>
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {places
          .filter((dest) => {
            const q = query.trim().toLowerCase();
            return (
              (!q || dest.name.toLowerCase().includes(q) || dest.description.toLowerCase().includes(q)) &&
              dest.rating >= minRating
            );
          })
          .map((dest) => (
          <div
            key={dest.id}
            className={`group tilt-on-hover rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 border ${
              isDark ? 'bg-slate-800 text-slate-100 border-slate-700' : 'bg-white text-slate-900 border-slate-200'
            }`}
          >
            <div className="relative">
              <img
                src={dest.image}
                alt={dest.name}
                className="h-52 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              <span className={`absolute top-3 left-3 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full shadow ${isDark ? 'bg-black/50 text-indigo-200' : 'bg-white/80 text-indigo-700'}`}>
                ⭐ {dest.rating}
              </span>
            </div>
            <div className="p-6">
              <h3 className={`text-xl font-bold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{dest.name}</h3>
              <p className={`${isDark ? 'text-slate-300' : 'text-slate-600'} mt-2`}>{dest.description}</p>
            </div>
          </div>
        ))}
        {places.filter((dest) => {
          const q = query.trim().toLowerCase();
          return (
            (!q || dest.name.toLowerCase().includes(q) || dest.description.toLowerCase().includes(q)) && dest.rating >= minRating
          );
        }).length === 0 && (
          <div className={`text-center col-span-full ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            No places found for this country.
          </div>
        )}
      </div>
    </section>
  );
}

export default CountryPage;
