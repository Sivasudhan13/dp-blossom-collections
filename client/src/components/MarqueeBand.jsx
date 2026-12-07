export default function MarqueeBand() {
  const items = [
    {
      text: 'Hand-Woven Malli Jasmine',
      img: '/images/products/lakshmi-jasmine-pin.jpeg',
    },
    {
      text: '22K Matte Temple Gold',
      img: '/images/products/lakshmi-kasu-blossom.jpeg',
    },
    {
      text: 'Ruby & Emerald Kemp',
      img: '/images/products/peacock-kemp-jhumka.jpeg',
    },
    {
      text: 'Muthu Pearl Jhumkas',
      img: '/images/products/pearl-veni-temple-trio.jpeg',
    },
    {
      text: 'Bespoke Bridal Jada',
      img: '/images/products/bridal-tray-collection.jpeg',
    },
  ];

  return (
    <div className="relative py-4 bg-[#161210] border-y border-[#C99E48]/30 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-8">
        {[...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-5 shrink-0">
            <img
              src={item.img}
              alt={item.text}
              className="w-9 h-9 rounded-full object-cover border border-[#C99E48]/70 shadow-sm"
            />
            <span className="font-serif italic text-xl sm:text-2xl tracking-wider text-[#FAF7F2]/90">
              {item.text}
            </span>
            <span className="w-1.5 h-1.5 rotate-45 bg-[#C99E48] inline-block ml-3" />
          </div>
        ))}
      </div>
    </div>
  );
}
