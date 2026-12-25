import Image from "next/image";

const logos = [
  { src: "/Airtel_Africa_logo.svg.webp", alt: "Airtel Africa" },
  { src: "/akb logo.png", alt: "AKB" },
  { src: "/banana logo.jfif", alt: "Banana" },
  { src: "/crdb logo.png", alt: "CRDB Bank" },
  { src: "/eacop-site-logo.png", alt: "East African Crude Oil Pipeline" },
  { src: "/equity bank logo.jpg", alt: "Equity Bank" },
  { src: "/nbc logo.png", alt: "NBC" },
  { src: "/nmb-logo.png", alt: "NMB Bank" },
  { src: "/vodacom_logo.webp", alt: "Vodacom" },
  { src: "/wwf_logo_large_rgb_72dpi_1.jpg", alt: "WWF" },
  { src: "/Yas_logo_2024.svg.webp", alt: "Yas" },
];

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <div key={logo.src} className="flex h-16 w-36 shrink-0 items-center justify-center">
          <Image
            src={logo.src}
            alt={hidden ? "" : logo.alt}
            width={180}
            height={72}
            className="h-12 w-36 object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
            sizes="144px"
          />
        </div>
      ))}
    </div>
  );
}

export function ClientLogos() {
  return (
    <section aria-labelledby="clients" className="overflow-hidden border-b border-evin-line bg-white py-12">
      <h2 id="clients" className="mb-8 text-center text-[12px] font-semibold uppercase tracking-[.18em] text-evin-soft">
        Some of the organisations we have worked with
      </h2>
      <div className="client-logo-viewport">
        <div className="client-logo-track flex w-max">
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>
    </section>
  );
}
