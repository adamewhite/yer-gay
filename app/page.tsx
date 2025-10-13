import Image from "next/image";
import { headers } from "next/headers";
import { Pinyon_Script } from "next/font/google";

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"], // optional
});

export const dynamic = "force-dynamic";

function getSubdomain(host: string) {
  const h = host.split(":")[0].toLowerCase();

  // *.localhost for dev
  if (h.endsWith(".localhost")) {
    const sub = h.slice(0, -".localhost".length);
    return sub === "www" ? "" : sub;
  }

  // real domain (configure ROOT_DOMAIN in .env.local for prod)
  const ROOT = (process.env.ROOT_DOMAIN || "yer.gay").toLowerCase();
  if (h === ROOT) return "";
  if (h.endsWith("." + ROOT)) {
    const sub = h.slice(0, -("." + ROOT).length);
    return sub === "www" ? "" : sub;
  }

  const parts = h.split(".");
  if (parts.length >= 3) return parts.slice(0, -2).join(".");
  return "";
}

function toDisplayName(sub: string) {
  return sub
    .replace(/[_.-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default async function Home() {
  const hdrs = await headers(); // <-- await here
  const host = hdrs.get("host") ?? "";
  const sub = getSubdomain(host);
  const name = toDisplayName(sub);

  return (
    <main style={{ position: "fixed", inset: 0, overflow: "hidden" }}>
      {/* Background GIF */}
      <Image
        src="/hyacinth.gif"
        alt="Hyacinth"
        fill
        priority
        unoptimized
        style={{ objectFit: "cover", zIndex: 1 }} // behind the text
      />

      {/* Optional dim overlay for contrast (remove if you don't want it) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.15)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Top-center: "Rob," only if there is a subdomain */}
      {name && (
        <div
          className={`[text-shadow: 0_1px_0_#d48af6, 0_3px_6px_rgba(0,0,0,.45), 0_10px_20px_rgba(0,0,0,.25) ] ${pinyon.className} absolute top-6 left-1/2 z-20 inline-block -translate-x-1/2 pb-[0.25em] text-[3rem] leading-[1.25] font-extrabold whitespace-nowrap text-[#efff43] sm:text-[4rem] md:text-[5.5rem] lg:text-[5.5rem] xl:text-[6rem]`}
        >
          {name},
        </div>
      )}

      {/* Left middle: "Yer" */}
      <div className="absolute inset-y-0 left-0 z-20 flex items-center pl-8">
        <span className="[text-shadow: 0_1px_0_#d48af6, 0_3px_6px_rgba(0,0,0,.45), 0_10px_20px_rgba(0,0,0,.25) ] inline-block pb-[0.25em] text-[3rem] leading-[1.25] font-extrabold whitespace-nowrap text-[#ed28f4] sm:text-[4rem] md:text-[5.5rem] lg:text-[5.5rem] xl:text-[6rem]">
          yer
        </span>
      </div>
      {/* Right middle: "gay." */}
      <div className="absolute inset-y-0 right-0 z-20 flex items-center pr-8">
        <span className="/* base text color (top tint) */ [text-shadow: 0_1px_0_#d48af6, /* slight darker step */ 0_3px_6px_rgba(0,0,0,.45), /* soft glow */ 0_10px_20px_rgba(0,0,0,.25) /* long falloff */ ] inline-block pb-[0.25em] text-[3rem] leading-[1.25] font-extrabold whitespace-nowrap text-[#ed28f4] sm:text-[4rem] md:text-[5.5rem] lg:text-[5.5rem] xl:text-[6rem]">
          gay
        </span>
      </div>
    </main>
  );
}
