const ITEMS = [
  { code: "EN590", label: "Diesel", basis: "Platts CIF NWE" },
  { code: "JET A-1", label: "Aviation Fuel", basis: "Platts FOB" },
  { code: "ULSD / PMS", label: "Gasoline", basis: "Platts MOPS" },
  { code: "LNG", label: "Liquefied Natural Gas", basis: "JKM-linked" },
  { code: "LPG", label: "Propane / Butane", basis: "Platts CP" },
  { code: "BITUMEN", label: "Pen Grade 60/70", basis: "FOB / CIF" },
  { code: "PETCOKE", label: "Petroleum Coke", basis: "FOB" },
  { code: "SULFUR", label: "Granular / Lump", basis: "FOB" },
  { code: "UREA", label: "Prilled 46%", basis: "FOB" },
];

export default function Ticker() {
  const row = [...ITEMS, ...ITEMS];

  return (
    <div className="relative bg-forest py-4 overflow-hidden pause-on-hover">
      <div className="flex w-max animate-ticker">
        {row.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-8 font-mono text-xs uppercase tracking-widest whitespace-nowrap"
          >
            <span className="text-gold font-semibold">{item.code}</span>
            <span className="text-cream/90">{item.label}</span>
            <span className="text-moss">/</span>
            <span className="text-cream/50">{item.basis}</span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-forest to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-forest to-transparent" />
    </div>
  );
}
