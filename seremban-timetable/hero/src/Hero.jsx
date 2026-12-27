// Full-bleed hero for the Seremban Line timetable.
// The section spans the whole viewport width (breaking out of any max-width parent), uses a real <img>
// so the browser can pick a size and load it early, and darkens the photo from the bottom so the
// white text and the button stay readable whatever the picture behind them.

const PHOTO = {
  base: 'hero/img/bangsar',
  widths: [640, 1024, 1600, 2400],
  alt: 'A KTM Komuter Class 92 train approaching Bangsar under the Kuala Lumpur skyline',
  credit: 'Photo: Takeshi Aida, CC BY-SA 2.0',
  creditUrl: 'https://commons.wikimedia.org/wiki/File:KTM_Komuter_Class_92_@_Bangsar_20230710_(53332466205).jpg',
};

function goToTimetable() {
  // jump to the live tracker if one is showing, otherwise to the station picker
  const target = document.querySelector('#app .tracker, #app .board');
  if (!target) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  const focusable = target.querySelector('#from') || target.querySelector('button, select');
  if (focusable) focusable.focus({ preventScroll: true });
}

export default function Hero({
  tracking = false,   // a trip is being tracked: the hero shrinks so the tracker stays on screen
  eyebrow = 'KTM Komuter · Seremban Line',
  title = 'Your next train, at a glance.',
  subtitle = 'Departure times, train numbers and a live stop-by-stop tracker for every station from Batu Caves to Pulau Sebang.',
  cta = tracking ? 'Track my train' : 'Check departures',
}) {
  const srcSet = PHOTO.widths.map((w) => `${PHOTO.base}-${w}.webp ${w}w`).join(', ');
  return (
    <section
      aria-labelledby="hero-title"
      className={`relative left-1/2 right-1/2 -mx-[50vw] isolate flex w-screen items-end overflow-hidden bg-[#13303d] transition-[min-height] duration-500 ease-out motion-reduce:transition-none ${tracking ? 'min-h-[136px] md:min-h-[160px]' : 'min-h-[85svh] md:min-h-[85vh]'}`}
    >
      <img
        src={`${PHOTO.base}-1600.jpg`}
        srcSet={srcSet}
        sizes="100vw"
        alt={PHOTO.alt}
        fetchpriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      {/* frosted glass that fades the photo into the page; styled in index.html so it follows the page look */}
      <div aria-hidden="true" className="hero-frost absolute inset-x-0 bottom-0 -z-10 h-[calc(var(--hero-overlap,96px)+48px)]" />

      <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${tracking ? 'pb-[calc(var(--hero-overlap,32px)+24px)] pt-16' : 'pb-[calc(var(--hero-overlap,96px)+32px)] pt-24 md:pb-[calc(var(--hero-overlap,96px)+48px)]'}`}>
        <div className="max-w-2xl text-white [text-shadow:0_1px_2px_rgb(0_0_0/0.45)]">
          <p className="text-xs/4 font-semibold uppercase tracking-[0.12em] text-white/80 [font-family:var(--f-display)]">{eyebrow}</p>
          <h1
            id="hero-title"
            className={`${tracking ? 'sr-only' : ''} mt-4 text-[32px]/[40px] font-bold text-white [font-family:var(--f-display)] [text-wrap:balance] md:text-[48px]/[56px] lg:text-[64px]/[72px]`}
          >
            {title}
          </h1>
          <p className={`mt-4 max-w-xl text-base/6 text-white/85 md:text-lg/7 ${tracking ? 'hidden' : ''}`}>{subtitle}</p>
          {!tracking && <button
            type="button"
            onClick={goToTimetable}
            className={`${tracking ? 'mt-6' : 'mt-8'} inline-flex min-h-12 [font-family:var(--f-body)] items-center gap-2 rounded-lg border-0 bg-[#e8a317] px-6 text-base/6 font-semibold text-[#2b1d00] shadow-lg shadow-black/30 transition-colors hover:bg-[#f0b43a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer`}
          >
            {cta}
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor"><path d="M10 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1z"/></svg>
          </button>}
        </div>
      </div>

      <a
        href={PHOTO.creditUrl}
        className="absolute right-4 top-4 text-xs/4 text-white/60 no-underline hover:text-white hover:underline"
        target="_blank"
        rel="noopener noreferrer"
      >
        {PHOTO.credit}
      </a>
    </section>
  );
}
