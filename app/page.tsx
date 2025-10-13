import Image from 'next/image';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic'; // read Host header at runtime

// read subdomain from Host
function getSubdomain(host: string) {
  const h = host.split(':')[0].toLowerCase(); // strip port

  // 1) Local dev: *.localhost
  if (h.endsWith('.localhost')) {
    const sub = h.slice(0, -'.localhost'.length); // "rob.localhost" -> "rob"
    return sub === 'www' ? '' : sub;
  }

  // 2) Production: your real root domain (e.g., yer.gay)
  const ROOT = (process.env.ROOT_DOMAIN || 'yer.gay').toLowerCase();
  if (h === ROOT) return '';
  if (h.endsWith('.' + ROOT)) {
    const sub = h.slice(0, -('.' + ROOT).length); // "rob.yer.gay" -> "rob"
    return sub === 'www' ? '' : sub;
  }

  // 3) Fallback: generic multi-label host (a.b.c.d)
  const parts = h.split('.');
  if (parts.length >= 3) return parts.slice(0, -2).join('.');
  return '';
}

function toDisplayName(sub: string) {
  // "rob-smith" -> "Rob Smith"
  return sub
    .replace(/[_.-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export default function Home() {
  const host = headers().get('host') ?? '';
  const sub = getSubdomain(host);
  const name = toDisplayName(sub); // "Rob", "Rob Smith", etc.

  return (
    <main style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}>
      {/* Background GIF */}
      <Image
        src='/hyacinth.gif'
        alt='Hyacinth'
        fill
        priority
        unoptimized
        style={{ objectFit: 'cover', zIndex: 1 }} // behind the text
      />

      {/* Optional dim overlay for contrast (remove if you don't want it) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.15)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Top-center: "Rob," only if there is a subdomain */}
      {name && (
        <div
          className='absolute top-6 left-1/2 -translate-x-1/2 z-20
                         inline-block whitespace-nowrap
      font-extrabold leading-[1.25] pb-[0.25em]
      text-[#e9a8ff]
      text-[3rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[5.5rem] xl:text-[6rem] 
      [text-shadow:
        0_1px_0_#d48af6,
        0_3px_6px_rgba(0,0,0,.45),
        0_10px_20px_rgba(0,0,0,.25)
      ]'
        >
          {name},
        </div>
      )}

      {/* Left middle: "Yer" */}
      <div className='absolute inset-y-0 left-0 flex items-center pl-8 z-20'>
        <span
          className='
            inline-block whitespace-nowrap
            font-extrabold leading-[1.25] pb-[0.25em]
            text-[#e9a8ff]
            text-[3rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[5.5rem] xl:text-[6rem] 
            [text-shadow:
              0_1px_0_#d48af6,
              0_3px_6px_rgba(0,0,0,.45),
              0_10px_20px_rgba(0,0,0,.25)
            ]
          '
        >
          yer
        </span>
      </div>
      {/* Right middle: "gay." */}
      <div className='absolute inset-y-0 right-0 flex items-center pr-8 z-20'>
        <span
          className='
      inline-block whitespace-nowrap
      font-extrabold leading-[1.25] pb-[0.25em]
      text-[#e9a8ff]   /* base text color (top tint) */
            text-[3rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[5.5rem] xl:text-[6rem] 
      [text-shadow:
        0_1px_0_#d48af6,   /* slight darker step */
        0_3px_6px_rgba(0,0,0,.45), /* soft glow */
        0_10px_20px_rgba(0,0,0,.25) /* long falloff */
      ]
    '
        >
          gay.
        </span>
      </div>
    </main>
  );
}
