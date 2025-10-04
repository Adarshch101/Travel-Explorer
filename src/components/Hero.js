const Hero = () => (
  <section
    id="hero"
    className="h-screen bg-cover bg-center flex flex-col items-center justify-center text-white text-center relative"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
    }}
  >
    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
    <h1
      className="float-slow text-6xl font-extrabold drop-shadow-lg relative text-transparent bg-clip-text"
      style={{
        backgroundImage:
          "linear-gradient(90deg, #6366F1 0%, #8B5CF6 25%, #EC4899 55%, #F59E0B 85%)",
      }}
    >
      Explore The World
    </h1>
    <p className="mt-6 text-lg max-w-2xl relative">
      Discover breathtaking destinations, plan your dream trip, and
      experience unique adventures with Travel Explorer.
    </p>
    <button
      onClick={() => {
        const el = document.getElementById("explore");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className="mt-8 px-8 py-3 bg-yellow-400 text-black font-semibold rounded-full shadow-lg hover:bg-yellow-300 transition relative btn-glow"
    >
      Start Exploring
    </button>
  </section>
);


export default Hero;