const instagramPosters = [
  { id: 'DhMtFLwRMQu', image: '/posters/DhMtFLwRMQu.jpg' },
  { id: 'DhMtzcdxtIK', image: '/posters/DhMtzcdxtIK.jpg' },
  { id: 'DhHuEErRWVz', image: '/posters/DhHuEErRWVz.jpg' },
  { id: 'DhHs0uIxdxD', image: '/posters/DhHs0uIxdxD.jpg' },
  { id: 'Dg4pc7uRWDD', image: '/posters/Dg4pc7uRWDD.jpg' },
  { id: 'Dg4pFJxx7G-', image: '/posters/Dg4pFJxx7G-.jpg' },
  { id: 'DgKYWjsxjJD', image: '/posters/DgKYWjsxjJD.jpg' },
  { id: 'DgHsjyRRDPu', image: '/posters/DgHsjyRRDPu.jpg' },
  { id: 'DfrfNwuxLtm', image: '/posters/DfrfNwuxLtm.jpg' },
];

function InstagramIcon({ className = 'w-3.5 h-3.5' }: { className?: string }) {
  return (
    <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export default function InstagramPosters() {
  return (
    <section
      id="posters"
      className="py-12 sm:py-16 bg-white border-t border-[#E5E7EB] overflow-hidden"
      aria-label="Instagram @tekloria.in"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 mb-6 flex items-center justify-between">
        <a
          href="https://www.instagram.com/tekloria.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#0B0B0F] hover:text-[#EF4444] transition-colors"
        >
          <span className="w-8 h-8 rounded-full bg-[#EF4444]/10 text-[#EF4444] flex items-center justify-center shrink-0">
            <InstagramIcon className="w-4 h-4" />
          </span>
          <span className="uppercase tracking-wider text-xs text-[#EF4444] font-semibold">Instagram</span>
          <span className="text-[#475569] text-xs sm:text-sm font-medium">@tekloria.in</span>
        </a>
      </div>

      {/* Seamless Horizontal Slide Animation (Posters Only) */}
      <div className="relative overflow-hidden max-w-full">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-white via-white/80 to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-white via-white/80 to-transparent z-20" />

        <div className="overflow-hidden py-2">
          <div className="animate-marquee flex items-center gap-4 sm:gap-6">
            {[...instagramPosters, ...instagramPosters].map((poster, idx) => (
              <div
                key={`${poster.id}-${idx}`}
                className="shrink-0 w-[210px] sm:w-[250px] lg:w-[270px] aspect-[4/5] overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-[#F8FAFC] shadow-sm hover:border-[#EF4444] transition-all duration-300 group"
              >
                <img
                  src={poster.image}
                  alt="Tekloria Instagram Poster"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
