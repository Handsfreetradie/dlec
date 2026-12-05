// Thin line icons, 64x64 grid.
const ICONS: Record<string, string> = {
  residential: "M8 30 32 10l24 20M15 26v28h34V26M26 54V38h12v16M43 18v-8h6v14",
  commercial: "M6 56h52M12 56V24l14-8v40M26 56V10l16-6v52M42 56V28l12 6v22M18 32h2M18 40h2M18 48h2M32 20h4M32 28h4M32 36h4M32 44h4",
  data: "M32 22v10M32 32 14 44M32 32l18 12M26 14a6 6 0 1 0 12 0 6 6 0 0 0-12 0zM8 50a6 6 0 1 0 12 0 6 6 0 0 0-12 0zM44 50a6 6 0 1 0 12 0 6 6 0 0 0-12 0z",
  ev: "M6 44l5-12h18l5 12v8H6zM6 44h28M14 52a3 3 0 1 0 0 .1M26 52a3 3 0 1 0 0 .1M42 14h14v38H42zM49 24l-4 8h6l-4 8M42 38h-6",
  solar: "M32 6v4M18 14l3 3M46 14l-3 3M12 26h4M48 26h4M24 26a8 8 0 1 1 16 0M14 36h36l6 16H8zM26 36l-4 16M38 36l4 16M11 44h42M32 52v6M24 58h16",
  consulting: "M6 8h42v42H6zM6 28h18M24 8v20M36 28v22M12 18a3 3 0 1 0 6 0 3 3 0 0 0-6 0zM44 58l2-8 12-12 4 4-12 12z",
  switchboard: "M12 6h40v52H12zM18 12h28v14H18zM18 32h12M18 40h12M18 48h12M38 32h8M38 40h8M38 48h8",
};

export default function Icon({ name, size = 64 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}
