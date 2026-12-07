export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-10 p-30 pt-60 bg-[#0E0636] -mt-30">
      <div className="flex items-center gap-8">
        <a
          href="mailto:amaopelumi96@gmail.com"
          className="text-white/80 leading-[100%] transition hover:text-white"
        >
          Contact
        </a>
        <a
          href="/privacy-policy"
          className="text-white/80 leading-[100%] transition hover:text-white"
        >
          Privacy Policy
        </a>
      </div>

      <div className="w-full flex justify-center leading-none pointer-events-none select-none translate-y-4 md:translate-y-8">
        <span className="text-[15vw] leading-[150%] font-extrabold tracking-[-2%] bg-linear-[180deg,#CFC4FF_0%,#1B133E_81.61%] bg-clip-text text-transparent">
          CONTRACK
        </span>
      </div>
    </footer>
  );
}
