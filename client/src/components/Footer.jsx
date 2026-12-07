export default function Footer() {
  return (
    <footer className="bg-[#161210] text-[#FAF7F2] border-t border-[#C99E48]/25 py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-[#C99E48] flex items-center justify-center font-serif text-lg text-[#E6C67A]">
            DP
          </div>
          <div>
            <p className="font-serif text-xl tracking-[0.12em] uppercase">
              DP Blossom Collections
            </p>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#FAF7F2]/55">
              Handcrafted Temple &amp; Jasmine Hair Couture
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#FAF7F2]/70">
          <a href="#collection" className="hover:text-[#E6C67A] transition-colors">
            Collection
          </a>
          <a href="#anatomy" className="hover:text-[#E6C67A] transition-colors">
            Craftsmanship
          </a>
          <a href="#lookbook" className="hover:text-[#E6C67A] transition-colors">
            Lookbook
          </a>
          <a href="#consultation" className="hover:text-[#E6C67A] transition-colors">
            Consultation
          </a>
        </div>

        <div className="text-center md:text-right space-y-1">
          <p className="text-xs text-[#FAF7F2]/50">
            © {new Date().getFullYear()} DP Blossom Collections. All rights reserved.
          </p>
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#E6C67A]/80">
            Developed by <span className="font-semibold text-[#E6C67A]">INMY</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
