import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTravel } from "../context/TravelContext";
import { useTheme } from "../context/ThemeContext";

function ContinentPage() {
  const { continentName } = useParams();
  const { destinations } = useTravel();
  const { isDark } = useTheme();
  const filtered = destinations.filter((d) => d.continent === continentName);

  // Group destinations by country
  const groupedByCountry = filtered.reduce((acc, dest) => {
    const key = dest.country || "Unknown";
    if (!acc[key]) acc[key] = [];
    acc[key].push(dest);
    return acc;
  }, {});
  const countries = Object.keys(groupedByCountry);

  // filters
  const [query, setQuery] = React.useState("");
  const [minRating, setMinRating] = React.useState(0);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className={`float-slow text-4xl font-bold text-center mb-3 ${isDark ? 'text-indigo-200' : 'text-indigo-700'}`}>
        Destinations in {continentName}
      </h2>
      <div className={`mx-auto mb-10 h-1 w-24 rounded-full ${isDark ? 'bg-indigo-400/60' : 'bg-indigo-600/70'}`}></div>
      {/* Filters */}
      <div className="reveal flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-10">
        <div className="flex-1">
          <label htmlFor="search-places" className="sr-only">Search places</label>
          <input
            id="search-places"
            type="text"
            placeholder="Search by place, description, or country..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`w-full rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 border ${
              isDark
                ? 'bg-slate-800 text-slate-100 placeholder-slate-400 border-slate-600'
                : 'bg-white text-slate-900 placeholder-slate-400 border-slate-300'
            }`}
          />
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="minRating" className="text-sm text-gray-600">Min rating</label>
          <select
            id="minRating"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value={0}>All</option>
            <option value={4.0}>4.0+</option>
            <option value={4.5}>4.5+</option>
            <option value={4.8}>4.8+</option>
          </select>
        </div>
      </div>
      <div className="space-y-16">
        {countries.map((country) => {
          const q = query.toLowerCase();
          const matches = groupedByCountry[country]
            .filter((dest) =>
              (
                dest.name.toLowerCase().includes(q) ||
                dest.description.toLowerCase().includes(q) ||
                (dest.country || '').toLowerCase().includes(q)
              ) && dest.rating >= minRating
            );
          if (matches.length === 0) return null;
          return (
          <section key={country} className="reveal">
            <div className="flex items-center justify-between mb-6">
              <Link
                to={`/continent/${continentName}/${country}`}
                className={`text-2xl font-semibold transition ${isDark ? 'text-slate-100 hover:text-indigo-300' : 'text-slate-800 hover:text-indigo-700'}`}
              >
                {country}
              </Link>
              <Link
                to={`/continent/${continentName}/${country}`}
                className={`text-sm ${isDark ? 'text-indigo-300 hover:text-indigo-200' : 'text-indigo-700 hover:text-indigo-800'}`}
                aria-label={`View all places in ${country}`}
              >
                {matches.length} places →
              </Link>
            </div>
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {matches.map((dest) => (
                <div
                  key={dest.id}
                  className="group tilt-on-hover bg-slate-800 text-slate-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 border border-slate-700"
                >
                  <div className="relative">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="h-52 w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                    <span className="absolute top-3 left-3 bg-black/50 text-indigo-200 backdrop-blur-sm text-xs font-semibold px-3 py-1 rounded-full shadow">
                      ⭐ {dest.rating}
                    </span>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-slate-100">{dest.name}</h4>
                    <p className="text-slate-300 mt-2">{dest.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )})}
      </div>
    </section>
  );
}

export default ContinentPage;
