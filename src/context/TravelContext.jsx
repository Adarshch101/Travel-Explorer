import React, { createContext, useContext } from "react";

const TravelContext = createContext();

export const TravelProvider = ({ children }) => {
  const destinations = [
    // ========== ASIA (5 countries x 5 places) ==========
    // India
    { id: 1, name: "Jaipur", continent: "Asia", country: "India", description: "The Pink City with Amber Fort & Hawa Mahal.", rating: 4.7, image: "https://images.unsplash.com/photo-1544989164-31dc3c645987" },
    { id: 2, name: "Goa", continent: "Asia", country: "India", description: "Beaches, forts and relaxed coastal vibes.", rating: 4.6, image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3" },
    { id: 3, name: "Varanasi", continent: "Asia", country: "India", description: "Ghats on the Ganges and spiritual ceremonies.", rating: 4.8, image: "https://images.unsplash.com/photo-1564507592333-c60657eea523" },
    { id: 4, name: "Kerala Backwaters", continent: "Asia", country: "India", description: "Houseboats through palm-lined canals.", rating: 4.7, image: "https://images.unsplash.com/photo-1607257373807-c8a84dfe8f7e" },
    { id: 5, name: "Leh Ladakh", continent: "Asia", country: "India", description: "High passes, monasteries and stark beauty.", rating: 4.9, image: "https://images.unsplash.com/photo-1606039687344-6f9b8d401327" },
    // Japan
    { id: 6, name: "Tokyo", continent: "Asia", country: "Japan", description: "Neon cityscapes, cuisine, and culture.", rating: 4.9, image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf" },
    { id: 7, name: "Kyoto", continent: "Asia", country: "Japan", description: "Temples, geisha districts, bamboo groves.", rating: 4.8, image: "https://images.unsplash.com/photo-1518544801976-3e188ae9f008" },
    { id: 8, name: "Osaka", continent: "Asia", country: "Japan", description: "Street food paradise and lively nightlife.", rating: 4.7, image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020a" },
    { id: 9, name: "Hokkaido", continent: "Asia", country: "Japan", description: "Snow, onsen, and natural landscapes.", rating: 4.6, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    { id: 10, name: "Nara", continent: "Asia", country: "Japan", description: "Deer park and ancient temples.", rating: 4.6, image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc" },
    // Thailand
    { id: 11, name: "Bangkok", continent: "Asia", country: "Thailand", description: "Grand Palace, street markets, canals.", rating: 4.6, image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365" },
    { id: 12, name: "Chiang Mai", continent: "Asia", country: "Thailand", description: "Mountain temples and night bazaars.", rating: 4.7, image: "https://images.unsplash.com/photo-1518544801976-3e188ae9f008?auto=format" },
    { id: 13, name: "Phuket", continent: "Asia", country: "Thailand", description: "Beaches, islands and turquoise waters.", rating: 4.5, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
    { id: 14, name: "Krabi", continent: "Asia", country: "Thailand", description: "Limestone cliffs and island-hopping.", rating: 4.6, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format" },
    { id: 15, name: "Ayutthaya", continent: "Asia", country: "Thailand", description: "Ancient ruins and UNESCO heritage.", rating: 4.5, image: "https://images.unsplash.com/photo-1535442976472-1f7a7c7e7edc" },
    // Indonesia
    { id: 16, name: "Bali", continent: "Asia", country: "Indonesia", description: "Temples, rice terraces and surf.", rating: 4.8, image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { id: 17, name: "Jakarta", continent: "Asia", country: "Indonesia", description: "Bustling capital with diverse culture.", rating: 4.3, image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format" },
    { id: 18, name: "Yogyakarta", continent: "Asia", country: "Indonesia", description: "Borobudur, Prambanan and arts scene.", rating: 4.7, image: "https://images.unsplash.com/photo-1494475673543-6a6a27143b22" },
    { id: 19, name: "Lombok", continent: "Asia", country: "Indonesia", description: "Beaches and Rinjani volcano treks.", rating: 4.5, image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98" },
    { id: 20, name: "Komodo", continent: "Asia", country: "Indonesia", description: "Pink beaches and Komodo dragons.", rating: 4.8, image: "https://images.unsplash.com/photo-1541417904950-b855846fe074?auto=format" },
    // Vietnam
    { id: 21, name: "Hanoi", continent: "Asia", country: "Vietnam", description: "Old Quarter, lakes and street food.", rating: 4.6, image: "https://images.unsplash.com/photo-1542596594-649edbc13630" },
    { id: 22, name: "Ho Chi Minh City", continent: "Asia", country: "Vietnam", description: "Dynamic city with history and cafes.", rating: 4.5, image: "https://images.unsplash.com/photo-1544989164-31dc3c645987?auto=format" },
    { id: 23, name: "Hoi An", continent: "Asia", country: "Vietnam", description: "Lantern-lit ancient town by the river.", rating: 4.8, image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020a?auto=format" },
    { id: 24, name: "Da Nang", continent: "Asia", country: "Vietnam", description: "Beaches and Marble Mountains.", rating: 4.5, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    { id: 25, name: "Ha Long Bay", continent: "Asia", country: "Vietnam", description: "Karst islands and emerald waters.", rating: 4.9, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0" },

    // ========== EUROPE (5 countries x 5 places) ==========
    // France
    { id: 26, name: "Paris", continent: "Europe", country: "France", description: "Eiffel Tower, Louvre and Seine.", rating: 4.9, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34" },
    { id: 27, name: "Nice", continent: "Europe", country: "France", description: "French Riviera and coastal promenades.", rating: 4.6, image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-1.2.1" },
    { id: 28, name: "Lyon", continent: "Europe", country: "France", description: "Gastronomy capital and old town.", rating: 4.7, image: "https://images.unsplash.com/photo-1516542076529-1ea3854896e6" },
    { id: 29, name: "Bordeaux", continent: "Europe", country: "France", description: "Wine chateaux and elegant boulevards.", rating: 4.6, image: "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e" },
    { id: 30, name: "Strasbourg", continent: "Europe", country: "France", description: "Half-timbered houses and canals.", rating: 4.7, image: "https://images.unsplash.com/photo-1576587182291-4b2b9b9add4e" },
    // Italy
    { id: 31, name: "Rome", continent: "Europe", country: "Italy", description: "Colosseum, Vatican and piazzas.", rating: 4.9, image: "https://images.unsplash.com/photo-1526481280698-8fcc13fd1d16?auto=format" },
    { id: 32, name: "Venice", continent: "Europe", country: "Italy", description: "Romantic canals and palazzos.", rating: 4.8, image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad" },
    { id: 33, name: "Florence", continent: "Europe", country: "Italy", description: "Renaissance art and Duomo views.", rating: 4.8, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
    { id: 34, name: "Amalfi Coast", continent: "Europe", country: "Italy", description: "Cliffside villages and azure seas.", rating: 4.7, image: "https://images.unsplash.com/photo-1473957974191-0f624d06e6af" },
    { id: 35, name: "Milan", continent: "Europe", country: "Italy", description: "Fashion, Duomo and Last Supper.", rating: 4.6, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format" },
    // Spain
    { id: 36, name: "Barcelona", continent: "Europe", country: "Spain", description: "Gaudí architecture and beaches.", rating: 4.8, image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade" },
    { id: 37, name: "Madrid", continent: "Europe", country: "Spain", description: "Museums, plazas and tapas.", rating: 4.7, image: "https://images.unsplash.com/photo-1464790719320-516ecd75af6c" },
    { id: 38, name: "Seville", continent: "Europe", country: "Spain", description: "Flamenco, Alcázar and orange trees.", rating: 4.7, image: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc" },
    { id: 39, name: "Valencia", continent: "Europe", country: "Spain", description: "City of Arts and Sciences, paella.", rating: 4.6, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
    { id: 40, name: "Granada", continent: "Europe", country: "Spain", description: "Alhambra and Moorish quarters.", rating: 4.8, image: "https://images.unsplash.com/photo-1473957974191-0f624d06e6af?auto=format" },
    // Germany
    { id: 41, name: "Berlin", continent: "Europe", country: "Germany", description: "History, art and nightlife.", rating: 4.7, image: "https://images.unsplash.com/photo-1508051123996-69f8caf4891d?auto=format" },
    { id: 42, name: "Munich", continent: "Europe", country: "Germany", description: "Beer gardens and Bavarian charm.", rating: 4.6, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    { id: 43, name: "Hamburg", continent: "Europe", country: "Germany", description: "Harbor city with canals.", rating: 4.5, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format" },
    { id: 44, name: "Cologne", continent: "Europe", country: "Germany", description: "Gothic cathedral and Rhine.", rating: 4.5, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0?auto=format" },
    { id: 45, name: "Dresden", continent: "Europe", country: "Germany", description: "Baroque architecture on the Elbe.", rating: 4.6, image: "https://images.unsplash.com/photo-1541417904950-b855846fe074" },
    // United Kingdom
    { id: 46, name: "London", continent: "Europe", country: "United Kingdom", description: "Museums, markets and landmarks.", rating: 4.8, image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e" },
    { id: 47, name: "Edinburgh", continent: "Europe", country: "United Kingdom", description: "Castle, Royal Mile and festivals.", rating: 4.7, image: "https://images.unsplash.com/photo-1473957974191-0f624d06e6af" },
    { id: 48, name: "Bath", continent: "Europe", country: "United Kingdom", description: "Roman baths and Georgian streets.", rating: 4.6, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    { id: 49, name: "Lake District", continent: "Europe", country: "United Kingdom", description: "Lakes, fells and cozy villages.", rating: 4.7, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
    { id: 50, name: "Cambridge", continent: "Europe", country: "United Kingdom", description: "Collegiate architecture and punts.", rating: 4.5, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },

    // ========== NORTH AMERICA (5 countries x 5 places) ==========
    // United States
    { id: 51, name: "New York City", continent: "North America", country: "United States", description: "Skyscrapers and Central Park.", rating: 4.8, image: "https://images.unsplash.com/photo-1508051123996-69f8caf4891d" },
    { id: 52, name: "San Francisco", continent: "North America", country: "United States", description: "Golden Gate and hills.", rating: 4.7, image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29" },
    { id: 53, name: "Grand Canyon", continent: "North America", country: "United States", description: "Vast red-rock canyon.", rating: 4.9, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
    { id: 54, name: "Yellowstone", continent: "North America", country: "United States", description: "Geysers and wildlife.", rating: 4.8, image: "https://images.unsplash.com/photo-1511497584788-876760111969" },
    { id: 55, name: "Miami", continent: "North America", country: "United States", description: "Art Deco and beaches.", rating: 4.6, image: "https://images.unsplash.com/photo-1512070679279-8988d32161be" },
    // Canada
    { id: 56, name: "Toronto", continent: "North America", country: "Canada", description: "CN Tower and multicultural city.", rating: 4.6, image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format" },
    { id: 57, name: "Vancouver", continent: "North America", country: "Canada", description: "Mountains, ocean and parks.", rating: 4.7, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    { id: 58, name: "Montreal", continent: "North America", country: "Canada", description: "French flair and festivals.", rating: 4.6, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0" },
    { id: 59, name: "Banff", continent: "North America", country: "Canada", description: "Turquoise lakes and peaks.", rating: 4.9, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c" },
    { id: 60, name: "Quebec City", continent: "North America", country: "Canada", description: "Cobblestones and chateau skyline.", rating: 4.7, image: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format" },
    // Mexico
    { id: 61, name: "Mexico City", continent: "North America", country: "Mexico", description: "Aztec roots, museums and tacos.", rating: 4.7, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format" },
    { id: 62, name: "Cancún", continent: "North America", country: "Mexico", description: "Caribbean beaches and resorts.", rating: 4.5, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format" },
    { id: 63, name: "Tulum", continent: "North America", country: "Mexico", description: "Mayan ruins on the sea.", rating: 4.6, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0?auto=format" },
    { id: 64, name: "Guadalajara", continent: "North America", country: "Mexico", description: "Mariachi and historic plazas.", rating: 4.4, image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e" },
    { id: 65, name: "Oaxaca", continent: "North America", country: "Mexico", description: "Cuisine, culture and mountains.", rating: 4.7, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    // Cuba
    { id: 66, name: "Havana", continent: "North America", country: "Cuba", description: "Classic cars and colonial charm.", rating: 4.6, image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format" },
    { id: 67, name: "Varadero", continent: "North America", country: "Cuba", description: "White sands and turquoise waters.", rating: 4.5, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
    { id: 68, name: "Trinidad", continent: "North America", country: "Cuba", description: "Cobbled streets and colorful houses.", rating: 4.6, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e" },
    { id: 69, name: "Cienfuegos", continent: "North America", country: "Cuba", description: "Sea breeze and neoclassical gems.", rating: 4.4, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format" },
    { id: 70, name: "Santiago de Cuba", continent: "North America", country: "Cuba", description: "Music heritage and fortresses.", rating: 4.5, image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format" },
    // Costa Rica
    { id: 71, name: "San José", continent: "North America", country: "Costa Rica", description: "Gateway to rainforests and volcanoes.", rating: 4.3, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    { id: 72, name: "La Fortuna", continent: "North America", country: "Costa Rica", description: "Arenal volcano and hot springs.", rating: 4.7, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
    { id: 73, name: "Monteverde", continent: "North America", country: "Costa Rica", description: "Cloud forests and hanging bridges.", rating: 4.8, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
    { id: 74, name: "Manuel Antonio", continent: "North America", country: "Costa Rica", description: "Beaches and wildlife.", rating: 4.7, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format" },
    { id: 75, name: "Tortuguero", continent: "North America", country: "Costa Rica", description: "Canals and turtle nesting sites.", rating: 4.6, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0" },

    // ========== SOUTH AMERICA (5 countries x 5 places) ==========
    // Brazil
    { id: 76, name: "Rio de Janeiro", continent: "South America", country: "Brazil", description: "Christ the Redeemer & beaches.", rating: 4.8, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
    { id: 77, name: "São Paulo", continent: "South America", country: "Brazil", description: "Cultural and culinary powerhouse.", rating: 4.5, image: "https://images.unsplash.com/photo-1526406915894-7bcd65f60845" },
    { id: 78, name: "Iguazu Falls", continent: "South America", country: "Brazil", description: "Thundering waterfalls in the jungle.", rating: 4.9, image: "https://images.unsplash.com/photo-1541417904950-b855846fe074" },
    { id: 79, name: "Salvador", continent: "South America", country: "Brazil", description: "Afro-Brazilian rhythm and colors.", rating: 4.6, image: "https://images.unsplash.com/photo-1551643549-0b2a66800b18" },
    { id: 80, name: "Brasilia", continent: "South America", country: "Brazil", description: "Modernist capital by Niemeyer.", rating: 4.4, image: "https://images.unsplash.com/photo-1581979682018-872f6e6b7965" },
    // Argentina
    { id: 81, name: "Buenos Aires", continent: "South America", country: "Argentina", description: "Tango, steak, and colorful barrios.", rating: 4.7, image: "https://images.unsplash.com/photo-1526481280698-8fcc13fd1d16" },
    { id: 82, name: "Mendoza", continent: "South America", country: "Argentina", description: "Andean vineyards and malbecs.", rating: 4.6, image: "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?auto=format" },
    { id: 83, name: "Bariloche", continent: "South America", country: "Argentina", description: "Lakes and alpine scenery.", rating: 4.7, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format" },
    { id: 84, name: "El Calafate", continent: "South America", country: "Argentina", description: "Perito Moreno glacier gateway.", rating: 4.8, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format" },
    { id: 85, name: "Ushuaia", continent: "South America", country: "Argentina", description: "End of the world harbor city.", rating: 4.6, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    // Peru
    { id: 86, name: "Machu Picchu", continent: "South America", country: "Peru", description: "Incan citadel in the Andes.", rating: 4.9, image: "https://images.unsplash.com/photo-1547592180-1a1dc1f7922b" },
    { id: 87, name: "Cusco", continent: "South America", country: "Peru", description: "Historic capital with Incan walls.", rating: 4.8, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0?auto=format" },
    { id: 88, name: "Lima", continent: "South America", country: "Peru", description: "Clifftop capital with gastronomy.", rating: 4.6, image: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc" },
    { id: 89, name: "Arequipa", continent: "South America", country: "Peru", description: "White city by volcanoes.", rating: 4.6, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    { id: 90, name: "Lake Titicaca", continent: "South America", country: "Peru", description: "Floating Uros islands and culture.", rating: 4.7, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e" },
    // Chile
    { id: 91, name: "Santiago", continent: "South America", country: "Chile", description: "Andean vistas and urban life.", rating: 4.6, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    { id: 92, name: "Valparaíso", continent: "South America", country: "Chile", description: "Street art and colorful hills.", rating: 4.6, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format" },
    { id: 93, name: "Atacama Desert", continent: "South America", country: "Chile", description: "Otherworldly salt flats and stars.", rating: 4.8, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0" },
    { id: 94, name: "Torres del Paine", continent: "South America", country: "Chile", description: "Granite towers and glacial lakes.", rating: 4.9, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c" },
    { id: 95, name: "Chiloé", continent: "South America", country: "Chile", description: "Wooden churches and folklore.", rating: 4.5, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format" },
    // Colombia
    { id: 96, name: "Bogotá", continent: "South America", country: "Colombia", description: "High-altitude capital and museums.", rating: 4.4, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    { id: 97, name: "Medellín", continent: "South America", country: "Colombia", description: "Eternal Spring and innovation.", rating: 4.6, image: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format" },
    { id: 98, name: "Cartagena", continent: "South America", country: "Colombia", description: "Walled city on the Caribbean.", rating: 4.7, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
    { id: 99, name: "Tayrona", continent: "South America", country: "Colombia", description: "Beaches and jungle trails.", rating: 4.7, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
    { id: 100, name: "Salento", continent: "South America", country: "Colombia", description: "Cocora Valley and coffee fincas.", rating: 4.6, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0" },

    // ========== AFRICA (5 countries x 5 places) ==========
    // South Africa
    { id: 101, name: "Cape Town", continent: "Africa", country: "South Africa", description: "Table Mountain & beaches.", rating: 4.8, image: "https://images.unsplash.com/photo-1534308983493-2c14b34b1f25" },
    { id: 102, name: "Johannesburg", continent: "Africa", country: "South Africa", description: "Culture, history and art.", rating: 4.4, image: "https://images.unsplash.com/photo-1526392060635-9d6019884377" },
    { id: 103, name: "Kruger National Park", continent: "Africa", country: "South Africa", description: "Big Five safaris.", rating: 4.9, image: "https://images.unsplash.com/photo-1508675801634-7b21d5d84719" },
    { id: 104, name: "Durban", continent: "Africa", country: "South Africa", description: "Warm beaches and curry trail.", rating: 4.5, image: "https://images.unsplash.com/photo-1585661265609-324fda3ac6d1" },
    { id: 105, name: "Stellenbosch", continent: "Africa", country: "South Africa", description: "Cape Winelands vineyards.", rating: 4.6, image: "https://images.unsplash.com/photo-1532465618-6f1b31926c9b" },
    // Morocco
    { id: 106, name: "Marrakech", continent: "Africa", country: "Morocco", description: "Medina souks and riads.", rating: 4.7, image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format" },
    { id: 107, name: "Fes", continent: "Africa", country: "Morocco", description: "Ancient alleys and tanneries.", rating: 4.6, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format" },
    { id: 108, name: "Chefchaouen", continent: "Africa", country: "Morocco", description: "Blue city in the Rif Mountains.", rating: 4.7, image: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format" },
    { id: 109, name: "Sahara Desert", continent: "Africa", country: "Morocco", description: "Erg dunes and camel treks.", rating: 4.8, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e" },
    { id: 110, name: "Essaouira", continent: "Africa", country: "Morocco", description: "Coastal fortress town.", rating: 4.5, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    // Egypt
    { id: 111, name: "Cairo", continent: "Africa", country: "Egypt", description: "Pyramids and bustling bazaars.", rating: 4.7, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format" },
    { id: 112, name: "Luxor", continent: "Africa", country: "Egypt", description: "Valley of the Kings and temples.", rating: 4.8, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0" },
    { id: 113, name: "Aswan", continent: "Africa", country: "Egypt", description: "Nile islands and Nubian culture.", rating: 4.6, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
    { id: 114, name: "Sharm El-Sheikh", continent: "Africa", country: "Egypt", description: "Red Sea reefs and resorts.", rating: 4.6, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
    { id: 115, name: "Alexandria", continent: "Africa", country: "Egypt", description: "Mediterranean port city.", rating: 4.5, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c" },
    // Kenya
    { id: 116, name: "Masai Mara", continent: "Africa", country: "Kenya", description: "Great Migration safaris.", rating: 4.9, image: "https://images.unsplash.com/photo-1508675801634-7b21d5d84719?auto=format" },
    { id: 117, name: "Nairobi", continent: "Africa", country: "Kenya", description: "Urban culture and nearby park.", rating: 4.4, image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format" },
    { id: 118, name: "Diani Beach", continent: "Africa", country: "Kenya", description: "White sands and turquoise sea.", rating: 4.7, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format" },
    { id: 119, name: "Mount Kenya", continent: "Africa", country: "Kenya", description: "High-altitude treks and peaks.", rating: 4.8, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format" },
    { id: 120, name: "Lamu", continent: "Africa", country: "Kenya", description: "Swahili heritage island.", rating: 4.6, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    // Tanzania
    { id: 121, name: "Serengeti", continent: "Africa", country: "Tanzania", description: "Endless plains and wildlife.", rating: 4.9, image: "https://images.unsplash.com/photo-1508675801634-7b21d5d84719" },
    { id: 122, name: "Zanzibar", continent: "Africa", country: "Tanzania", description: "Spice island with beaches.", rating: 4.7, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
    { id: 123, name: "Kilimanjaro", continent: "Africa", country: "Tanzania", description: "Africa’s highest summit.", rating: 4.8, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format" },
    { id: 124, name: "Ngorongoro Crater", continent: "Africa", country: "Tanzania", description: "Caldera teeming with wildlife.", rating: 4.9, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
    { id: 125, name: "Arusha", continent: "Africa", country: "Tanzania", description: "Gateway to northern parks.", rating: 4.5, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },

    // ========== AUSTRALIA/OCEANIA (5 countries x 5 places) ==========
    // Australia
    { id: 126, name: "Sydney", continent: "Australia", country: "Australia", description: "Opera House and harbor.", rating: 4.7, image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
    { id: 127, name: "Melbourne", continent: "Australia", country: "Australia", description: "Laneways and coffee culture.", rating: 4.7, image: "https://images.unsplash.com/photo-1526481280698-8fcc13fd1d16" },
    { id: 128, name: "Great Barrier Reef", continent: "Australia", country: "Australia", description: "World’s largest reef.", rating: 4.9, image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29" },
    { id: 129, name: "Uluru", continent: "Australia", country: "Australia", description: "Sacred red monolith.", rating: 4.8, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
    { id: 130, name: "Perth", continent: "Australia", country: "Australia", description: "Beaches and parks.", rating: 4.5, image: "https://images.unsplash.com/photo-1545129180-65108ea2ffd5" },
    // New Zealand
    { id: 131, name: "Auckland", continent: "Australia", country: "New Zealand", description: "Harbor city of sails.", rating: 4.6, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
    { id: 132, name: "Queenstown", continent: "Australia", country: "New Zealand", description: "Adventure capital on a lake.", rating: 4.8, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c" },
    { id: 133, name: "Rotorua", continent: "Australia", country: "New Zealand", description: "Geothermal wonders and Maori culture.", rating: 4.7, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    { id: 134, name: "Milford Sound", continent: "Australia", country: "New Zealand", description: "Fiords and waterfalls.", rating: 4.9, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e" },
    { id: 135, name: "Wellington", continent: "Australia", country: "New Zealand", description: "Windy capital with cafes.", rating: 4.6, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format" },
    // Fiji
    { id: 136, name: "Nadi", continent: "Australia", country: "Fiji", description: "Main gateway and island hopping.", rating: 4.4, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
    { id: 137, name: "Coral Coast", continent: "Australia", country: "Fiji", description: "Reefs and beaches.", rating: 4.6, image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format" },
    { id: 138, name: "Mamanuca Islands", continent: "Australia", country: "Fiji", description: "Idyllic islands and snorkeling.", rating: 4.7, image: "https://images.unsplash.com/photo-1518459031867-a89b944bffe0" },
    { id: 139, name: "Suva", continent: "Australia", country: "Fiji", description: "Capital with markets and museums.", rating: 4.3, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    { id: 140, name: "Taveuni", continent: "Australia", country: "Fiji", description: "Garden Island waterfalls.", rating: 4.6, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
    // Papua New Guinea
    { id: 141, name: "Port Moresby", continent: "Australia", country: "Papua New Guinea", description: "Gateway city to wild PNG.", rating: 4.0, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format" },
    { id: 142, name: "Kokoda Track", continent: "Australia", country: "Papua New Guinea", description: "Historic jungle trek.", rating: 4.6, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format" },
    { id: 143, name: "Rabaul", continent: "Australia", country: "Papua New Guinea", description: "Volcanoes and WWII history.", rating: 4.4, image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format" },
    { id: 144, name: "Tufi", continent: "Australia", country: "Papua New Guinea", description: "Fjords and diving.", rating: 4.6, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format" },
    { id: 145, name: "Madang", continent: "Australia", country: "Papua New Guinea", description: "Coral reefs and culture.", rating: 4.5, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format" },
    // Samoa
    { id: 146, name: "Apia", continent: "Australia", country: "Samoa", description: "Laid-back capital and markets.", rating: 4.3, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
    { id: 147, name: "Upolu", continent: "Australia", country: "Samoa", description: "Waterfalls and beaches.", rating: 4.6, image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21" },
    { id: 148, name: "Savai'i", continent: "Australia", country: "Samoa", description: "Lava fields and blowholes.", rating: 4.5, image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29" },
    { id: 149, name: "To Sua Ocean Trench", continent: "Australia", country: "Samoa", description: "Natural swimming hole.", rating: 4.8, image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e" },
    { id: 150, name: "Manono Island", continent: "Australia", country: "Samoa", description: "Car-free island life.", rating: 4.4, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc" },
  ];

  return (
    <TravelContext.Provider value={{ destinations }}>
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => useContext(TravelContext);
