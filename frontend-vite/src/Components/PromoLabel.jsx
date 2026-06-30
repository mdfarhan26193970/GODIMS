const PromoLabel = () => {
  const offers = [
    " 10% OFF on Hosting Services — Secure, Fast & Reliable Hosting Solutions",
    " 12% OFF on Web Development till September 30",
    " AI Chatbots & AI Agents Available for Business Automation",
    " Free Consultation for New Projects",
    " Web, App, AI & Branding Solutions Under One Roof"
  ];

  return (
    <div className="relative -rotate-2 cursor-pointer overflow-hidden border-y border-cyan-500/20 bg-slate-950/70 backdrop-blur-xl">

      {/* Glow Layer */}
 
      <div className="
      absolute inset-0
      bg-gradient-to-r
      from-cyan-500/10
      via-blue-500/5
      to-purple-500/10
      " />

      {/* Left Blur */}

      <div className="
      absolute left-0 top-0
      h-full w-20
      z-10
      bg-gradient-to-r
      from-slate-950
      to-transparent
      " />

      {/* Right Blur */}

      <div className="
      absolute right-0 top-0
      h-full w-20
      z-10
      bg-gradient-to-l
      from-slate-950
      to-transparent
      " />

      {/* Moving Strip */}

      <div className="
      flex
      whitespace-nowrap
      animate-marquee
      py-3
      hover:[animation-play-state:paused]
      ">

        {[...offers, ...offers].map((item, index) => (
          <div
            key={index}
            className="
            flex
            items-center
            mx-10
            gap-4
            "
          >

            <span className="
            px-3 py-1
            rounded-full
            text-xs
            border border-cyan-400/20
            bg-white/5
            text-cyan-300
            backdrop-blur-md
            shadow-lg shadow-cyan-500/10
            animate-pulse
            ">
              OFFER
            </span>

            <span className="
            text-sm
            md:text-base
            text-white/90
            font-medium
            tracking-wide
            ">
              {item}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
};

export default PromoLabel;