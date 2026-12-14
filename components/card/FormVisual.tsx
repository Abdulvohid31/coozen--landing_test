import FloatingTiles, {
  type FloatingTile,
} from "@/components/card/FloatingTiles";

type FormVisualProps = {
  tiles: readonly FloatingTile[];
};

// The decorative panel beside a lead form: the dot-grid backdrop and glow
// with a cluster of floating icon tiles.
export default function FormVisual({ tiles }: FormVisualProps) {
  return (
    <div className="relative isolate overflow-hidden rounded-xl bg-secondary md:col-span-2">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-dot-grid mask-fade-edges"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-glow-primary"
      />
      <FloatingTiles tiles={tiles} className="aspect-video md:aspect-square" />
    </div>
  );
}
