/*
 * The glow you see at the edges when you close your eyes: soft, out-of-focus
 * light pooled near the borders of the screen. Fixed behind everything,
 * monochrome-cool (ice blue, steel, cold white), drifting very slowly.
 * Radial gradients instead of filter: blur — far cheaper to paint.
 */
const blobs = [
  // ice blue, top-left
  "left-[-20vw] top-[-25vh] h-[80vh] w-[70vw] [background:radial-gradient(closest-side,rgba(169,210,236,0.16),transparent)] animate-drift-a",
  // steel blue, right edge
  "right-[-25vw] top-[25vh] h-[90vh] w-[60vw] [background:radial-gradient(closest-side,rgba(110,150,190,0.13),transparent)] animate-drift-b",
  // cold white, bottom-left
  "bottom-[-30vh] left-[-10vw] h-[80vh] w-[60vw] [background:radial-gradient(closest-side,rgba(225,232,240,0.07),transparent)] animate-drift-c",
  // faint ice, bottom-right
  "bottom-[-25vh] right-[-15vw] h-[70vh] w-[55vw] [background:radial-gradient(closest-side,rgba(169,210,236,0.10),transparent)] animate-drift-a",
];

export function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {blobs.map((cls) => (
        <div key={cls} className={`absolute rounded-full ${cls}`} />
      ))}
      {/* Soft cold rim around the whole viewport */}
      <div className="absolute inset-0 shadow-[inset_0_0_180px_rgba(169,210,236,0.06)]" />
    </div>
  );
}
