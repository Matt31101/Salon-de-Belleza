import ScrollVelocity from "@/components/react-bits/ScrollVelocity/ScrollVelocity";

const SERVICES_LINE_ONE = "Peluquería · Color · Tratamientos capilares · Uñas · Podología";
const SERVICES_LINE_TWO = "Cejas · Pestañas · Faciales · Corporales · Depilación";

export function ServicesMarquee() {
  return (
    <section
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-pine py-6 sm:py-8"
    >
      <ScrollVelocity
        texts={[SERVICES_LINE_ONE, SERVICES_LINE_TWO]}
        velocity={55}
        numCopies={3}
        pauseOnHover
        fadeEdges
        skewWithVelocity={2.5}
        gap={44}
        fontSize="clamp(1.35rem,3.4vw,2.5rem)"
        fontWeight={500}
        color="#FAF7F2"
        className="font-display tracking-tight"
        scrollerStyle={{ paddingBlock: "0.16em" }}
        separator={<span className="text-terracotta">✦</span>}
        outlineAlternate
      />
    </section>
  );
}
