import Grainient from "@/components/react-bits/Grainient";

export function SiteBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <Grainient
        colors={["#f3c99f", "#e2913f", "#d4631f", "#f3a04a", "#9a3412"]}
        type="linear"
        angle={55}
        bands={1}
        softness={1}
        flow={1.05}
        scale={1.35}
        speed={0.2}
        silk={0.4}
        grainAmount={0.07}
        grainSize={1.2}
        grainAnimated={false}
        contrast={1.02}
        saturation={1}
        variation={1}
        interactive
        stir={1}
        clickSwirl
        intro
        dpr={1.5}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,247,242,0.2)_0%,rgba(250,247,242,0.32)_45%,rgba(250,247,242,0.26)_100%)]" />
    </div>
  );
}
