export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60 animate-fade-in"
        >
          <source
            src="https://cdn.builder.io/o/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F76cc34ecb7244839914b5aacf9f73bcf?alt=media&token=8248b19e-be1f-4347-ad8f-ec79a70411da&apiKey=655e17305f8242b79dbf44ce4d0d1ed5"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        {/* Main Message */}
        <div className="space-y-6 max-w-3xl">
          <p className="sa9r-hero-text text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight px-4">
            Eagles are magnificent birds of prey, known for their strength, sharp vision, and regal appearance.
          </p>

          {/* Accent Line */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <div className="w-8 h-0.5 bg-sa9r-red"></div>
            <span className="text-sa9r-red text-xs font-bold tracking-widest">
              PREMIUM QUALITY
            </span>
            <div className="w-8 h-0.5 bg-sa9r-red"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/60 text-xs font-semibold tracking-widest">
            SCROLL DOWN
          </span>
          <div className="w-0.5 h-6 bg-white/60 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
