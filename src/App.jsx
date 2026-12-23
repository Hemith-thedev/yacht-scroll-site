import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FaAnchor,
  FaChevronDown,
  FaCompass,
  FaFilm,
  FaBed,
  FaBath,
  FaWater,
  FaHelicopter,
  FaSwimmingPool,
  FaUtensils,
} from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    id: 'lounge',
    tag: '01 • Main Salon',
    title: 'Crafted in Calm',
    desc: 'Panoramic glazing, custom Italian leather, and warm ambient lighting turn every mile into a private retreat.',
    icon: FaCompass,
    align: 'left',
  },
  {
    id: 'kitchen',
    tag: '02 • Galley',
    title: 'Culinary Precision',
    desc: 'A seamless open-plan kitchen crafted with book-matched marble and integrated smart appliances.',
    icon: FaUtensils,
    align: 'right',
  },
  {
    id: 'cinema',
    tag: '03 • Private Theatre',
    title: 'Beyond the Screen',
    desc: 'Acoustic-engineered plush seating with immersive surround sound for private screenings at sea.',
    icon: FaFilm,
    align: 'left',
  },
  {
    id: 'bedroom',
    tag: '04 • Master Suite',
    title: 'Wake Up to Horizons',
    desc: 'Floor-to-ceiling ocean views wrapped in minimalist textures and soft indirect lighting.',
    icon: FaBed,
    align: 'right',
  },
  {
    id: 'bathroom',
    tag: '05 • En-Suite Spa',
    title: 'Architectural Serenity',
    desc: 'Monolithic stone basins, rainfall glass showers, and spa-grade ambient illumination.',
    icon: FaBath,
    align: 'left',
  },
  {
    id: 'underwater',
    tag: '06 • Sub-Deck Lounge',
    title: 'Beneath the Surface',
    desc: 'A rare underwater observation sanctuary surrounded by glowing marine depth.',
    icon: FaWater,
    align: 'right',
  },
  {
    id: 'deck',
    tag: '07 • Aft Deck',
    title: 'Open to the Breeze',
    desc: 'Teakwood expanses and sliding glass doors dissolve the line between interior luxury and open ocean.',
    icon: FaAnchor,
    align: 'left',
  },
  {
    id: 'helipad',
    tag: '08 • Upper Deck & Helipad',
    title: 'Arrive Without Limits',
    desc: 'An elevated teak deck crowned by a private touch-and-go helipad built for global voyages.',
    icon: FaHelicopter,
    align: 'right',
  },
  {
    id: 'pool',
    tag: '09 • Illuminated Pool',
    title: 'Glow After Dusk',
    desc: 'An infinity pool reflecting the twilight sky with custom underwater LED illumination.',
    icon: FaSwimmingPool,
    align: 'left',
  },
  {
    id: 'exterior',
    tag: '10 • Coastal Profile',
    title: 'Pure Hydrodynamics',
    desc: 'Sculpted lines and reflective glass hulls resting effortlessly along the shoreline.',
    icon: FaCompass,
    align: 'right',
  },
];

export default function App() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const ctx = gsap.context(() => {
      const setupScroll = () => {
        // 1. Video Scrubbing Animation across entire 33s video
        gsap.to(video, {
          currentTime: video.duration || 33,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.4,
            onUpdate: (self) => {
              setProgress(Math.round(self.progress * 100));
            },
          },
        });

        // 2. Fade & Slide-Up each chapter card cleanly
        const cards = gsap.utils.toArray('.story-card');
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 1, y: 40 },
            {
              opacity: 1,
              y: 0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                end: 'top 45%',
                scrub: true,
              },
            }
          );
        });
      };

      if (video.readyState >= 1) {
        setupScroll();
      } else {
        video.addEventListener('loadedmetadata', setupScroll, { once: true });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative bg-black text-white">
      {/* Minimal Glass Top Navbar */}
      {/* Hidden SVG Filter for Liquid Glass Distortion */}
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="bottom-glass-distortion">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.015 0.02"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="50"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <nav className="fixed top-4 left-1/2 z-50 flex w-[92%] max-w-5xl -translate-x-1/2 items-center justify-between rounded-full border border-white/15 bg-black/40 px-5 py-3 backdrop-blur-md md:px-8">
        <div className="flex items-center gap-2 text-sm font-semibold tracking-wider uppercase md:text-base">
          <FaAnchor className="text-sky-400" />
          <span>Horizon 88</span>
        </div>
        <button className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide transition hover:bg-white hover:text-black md:text-sm">
          Book Tour
        </button>
      </nav>

      {/* Fixed Background 33s Video */}
      <div className="fixed inset-0 z-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src="/yacht.mp4"
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover scale-120"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50" />
      </div>

      {/* Scrollable Story Content (1200vh = ~33s butter-smooth pace) */}
      <main className="relative z-10 h-[1200vh]">
        {/* Hero Section */}
        <section className="flex h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
            Step Inside <span className="text-sky-400">Perfection</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm text-white/75 md:text-base lg:text-lg">
            Scroll down to glide seamlessly through 11 signature spaces—from the main salon to the open seashore.
          </p>
          <div className="mt-10 flex animate-bounce flex-col items-center gap-2 text-xs tracking-widest text-white/60 uppercase">
            <span>Scroll to Explore</span>
            <FaChevronDown />
          </div>
        </section>

        {/* 10 Story Chapters */}
        <div className="flex h-[1000vh] flex-col justify-between">
          {chapters.map(({ id, tag, title, desc, icon: Icon, align }) => (
            <section
              key={id}
              className={`flex h-screen items-center px-6 md:px-16 lg:px-24 ${align === 'right' ? 'justify-end' : 'justify-start'
                }`}
            >
              <div className="story-card max-w-md rounded-2xl border border-white/15 bg-black/45 p-6 backdrop-blur-lg md:p-8">
                <div className="mb-3 flex items-center gap-2 text-sky-400">
                  <Icon className="text-lg" />
                  <span className="text-xs font-semibold tracking-widest uppercase">
                    {tag}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">
                  {desc}
                </p>
              </div>
            </section>
          ))}
        </div>

        {/* Finale Section */}
        <section className="flex h-screen flex-col items-center justify-center px-6 text-center">
          <h2 className="story-card text-3xl font-bold md:text-5xl lg:text-6xl">
            Built for Endless Voyages
          </h2>
          <p className="story-card mt-4 max-w-md text-sm text-white/75 md:text-base">
            Experience pure hydrodynamic engineering and timeless architectural design.
          </p>
          <button className="story-card mt-8 rounded-full bg-sky-500 px-8 py-3 text-sm font-semibold text-black transition hover:bg-sky-400 md:text-base">
            Request Private Viewing
          </button>
        </section>
      </main>

      {/* 5-Layer Seamless Progressive Blur + Exact Logo Mask */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 h-40 md:h-52">
        <div
          className="absolute inset-0 backdrop-blur-[2px]"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 22%)',
            maskImage: 'linear-gradient(to bottom, transparent 0%, white 22%)',
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[6px]"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 15%, white 42%)',
            maskImage: 'linear-gradient(to bottom, transparent 15%, white 42%)',
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[8px]"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 28%, white 58%)',
            maskImage: 'linear-gradient(to bottom, transparent 28%, white 58%)',
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[12px]"
          style={{
            filter: 'url(#bottom-glass-distortion)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 40%, white 72%)',
            maskImage: 'linear-gradient(to bottom, transparent 40%, white 72%)',
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[16px]"
          style={{
            filter: 'url(#bottom-glass-distortion)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 52%, white 90%)',
            maskImage: 'linear-gradient(to bottom, transparent 52%, white 90%)',
          }}
        />
      </div>

      {/* Sticky Bottom HUD over the Progressive Blur */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between px-6 py-4 md:px-12">
        <span className="text-[11px] font-medium tracking-widest text-white/65 uppercase md:text-xs">
          Horizon 88 • 3D Tour
        </span>
        <div className="flex items-center gap-3">
          <div className="h-1 w-20 overflow-hidden rounded-full bg-white/15 md:w-28">
            <div
              className="h-full rounded-full bg-sky-400 transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-9 text-right text-[11px] font-semibold text-white/80 md:text-xs">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}