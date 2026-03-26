export default function BrandStory() {
  return (
    <section className="relative w-full bg-white py-20 md:py-32 overflow-hidden border-t border-black">
      {/* Eagle Silhouette Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg
          viewBox="0 0 1000 1000"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            fill="currentColor"
            d="M500 100 L650 300 L800 250 L700 400 L850 450 L650 480 L700 650 L500 550 L300 650 L350 480 L150 450 L300 400 L200 250 L350 300 Z"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight">
              The Rise of <span className="text-sa9r-red">SA9R</span>
            </h2>

            <div className="space-y-4 md:space-y-6 text-base md:text-lg leading-relaxed">
              <p>
                SA9R started as a simple idea — a vision of freedom, ambition,
                and strength.
              </p>

              <p>
                Inspired by the eagle, a symbol that flies higher than the rest,
                SA9R represents those who refuse to stay ordinary.
              </p>

              <p>
                Every piece is created for people who move differently, think
                bigger, and aim higher.
              </p>

              <div className="pt-3 md:pt-4 border-t border-black">
                <p className="font-bold text-sm md:text-base">
                  Made in Morocco.<br />
                  Built for those who rise above.
                </p>
              </div>
            </div>
          </div>

          {/* Eagle Image */}
          <div className="flex items-center justify-center mt-8 md:mt-0">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F7be49e5a5d5e45568b14daaebbff6a4a?format=webp&width=800&height=1200"
              alt="SA9R Eagle"
              className="w-full md:max-w-md h-auto object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
