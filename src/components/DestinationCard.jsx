import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const DestinationCard = ({ destination }) => {
  const { toggleFavorite, favorites, setSelectedDestination } =
    useContext(AppContext);
  const isFavorite = favorites.includes(destination.id);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 cursor-pointer border border-indigo-50">
      <div className="relative" onClick={() => setSelectedDestination(destination)}>
        <img
          src={destination.images[0]}
          alt={destination.name}
          className="h-48 w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
        <span className="absolute top-3 left-3 bg-white/90 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full shadow">
          ⭐ {destination.rating}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite(destination.id); }}
          className={`absolute top-3 right-3 px-2 py-1 rounded-full shadow text-sm font-semibold transition ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'}`}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          ♥
        </button>
      </div>
      <div className="p-5">
        <h2 className="font-bold text-lg text-gray-800">{destination.name}</h2>
        <p className="text-gray-600 mt-2 line-clamp-2">{destination.description}</p>
      </div>
    </div>
  );
};

export default DestinationCard;
