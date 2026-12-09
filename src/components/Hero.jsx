
const Hero = () => {
  return (
    <section className="bg-gray-100 px-6 py-16">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

        <div className="flex-1">

          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Find Your Perfect Products
          </h1>

          <p className="text-gray-600 mt-5 text-lg">
            Explore a wide range of quality products at
            affordable prices. Enjoy shopping with the best
            deals and offers.
          </p>

          <button className="bg-black text-white px-6 py-3 rounded-lg mt-6 hover:bg-gray-700">
            Explore Now
          </button>

        </div>

        {/* Image Section */}
        <div className="flex-1">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
            alt="Shopping"
            className="w-full h-80 object-cover rounded-xl"
          />
        </div>

      </div>

    </section>
  );
};

export default Hero;
