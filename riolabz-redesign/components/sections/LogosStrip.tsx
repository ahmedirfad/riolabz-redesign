import ScrollReveal from "@/components/animations/ScrollReveal";

export default function LogosStrip() {
  const clientLogos = [
    { name: "Infotanks", src: "/images/client-logo-infotanks.png" },
    { name: "Jerucap", src: "/images/client-logo-jerucap.png" },
    { name: "Smita Memorial", src: "/images/client-logo-smitamemorial.png" },
    { name: "Fantasy Park", src: "/images/client-logo-fantasypark.png" },
    { name: "Sabine Hospitals", src: "/images/client-logo-sabine.png" },
    { name: "Vivifi", src: "/images/client-logo-vivifi.png" },
  ];

  return (
    <div className="border-y border-line py-14 bg-paper-2/20 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <ScrollReveal>
          <div className="text-center text-[10px] font-mono text-slate-2 uppercase tracking-widest mb-10">
            COMPANIES WE HAVE DEPLOYED WEB DEVELOPMENT SYSTEMS FOR
          </div>
          <div className="flex flex-row items-center justify-center gap-4 sm:gap-6 md:gap-10">
            {clientLogos.map((logo, idx) => (
              <div key={idx} className="group flex-1 flex items-center justify-center h-12 sm:h-16 md:h-20 max-w-[176px] select-none">
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="max-h-full max-w-full object-contain filter grayscale opacity-45 transition-all duration-350 ease-out group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
