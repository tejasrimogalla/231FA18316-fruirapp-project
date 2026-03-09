const HeroBanner = () => {
  return (
    <section className="bg-accent rounded-2xl mx-4 md:mx-8 mt-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
        <div className="flex-1 p-8 md:p-12">
          <p className="text-foreground text-lg font-semibold mb-1">Fresh &amp; Organic</p>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-3">
            <span className="text-primary">Fruits</span> Delivered<br />to Your Door
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mb-6">
            Taste the Nature, Enjoy the Freshness!
          </p>
          <button className="bg-primary text-primary-foreground font-bold px-8 py-3 rounded-xl text-base hover:opacity-90 transition-opacity">
            Shop Now →
          </button>
        </div>
        <div className="flex-1 flex justify-center p-4 md:p-8">
          <img
            src="/fruits/hero-basket.png"
            alt="Fresh fruit basket"
            className="w-full max-w-md object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
