// MOTION Extras #15 Preloader. On the first page of a visit the studio name rises, a line draws across
// with a count to 100, and the ink sheet lifts off the page (1.4 s). Pure CSS: it lifts itself even
// without JS, never takes clicks, and the page loads underneath. The inline script in the site layout
// adds html.seen on later pages of the visit and with reduced motion, which hides it.
const NAME = "Corbel & Ash";

export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <span className="text-small opacity-70">Concept project · fictional studio</span>
      <div className="flex flex-col gap-5">
        <span className="text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.05em]">
          {Array.from(NAME).map((ch, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-top">
              <span className="pre-letter inline-block" style={{ animationDelay: `${120 + i * 28}ms` }}>
                {ch === " " ? "\u00a0" : ch}
              </span>
            </span>
          ))}
        </span>
        <div className="flex items-center gap-5">
          <span className="pre-line h-px flex-1 bg-paper" />
          <span className="pre-count w-[3ch] text-right text-small tabular-nums" />
        </div>
      </div>
    </div>
  );
}
