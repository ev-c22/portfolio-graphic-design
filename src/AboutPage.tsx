import { useEffect, useState, type CSSProperties } from "react";
import SiteFooter from "./SiteFooter";

// About page, built from the "Mi portafolio con IA" Figma prototype:
// a photo mosaic, the About text and the footer. Responsive: on mobile the
// mosaic becomes two columns and the text a single column.

const jaro = "font-['Jaro:Regular'] [font-variation-settings:'opsz'_6]";

const asset = (file: string) => `/assets/about/${file}`;

type Tile = {
  // Grid placement on desktop (bento: 6 columns x 3 rows of square cells).
  desktop: string;
  // Grid placement on mobile (2 columns); omitted tiles are hidden there.
  mobile?: string;
  image?: { file: string; alt: string; style: CSSProperties; caption?: string };
  // Extra photos shown one after another while the tile is hovered.
  // A caption is written along the bottom while its photo is showing.
  hoverImages?: { file: string; style: CSSProperties; caption?: string }[];
  // Text for the vintage grape frame that ends the hover sequence; \n starts a new line.
  hoverText?: string;
};

// Crops tuned to match the framing of each photo in the Figma design.
const tiles: Tile[] = [
  {
    desktop: "md:col-start-1 md:row-start-1",
    mobile: "order-2",
    image: {
      file: "painting.jpg",
      alt: "Painting of a woman with an octopus by the sea",
      style: { objectPosition: "50% 50%", transform: "scale(2.8)", transformOrigin: "62% 39%" },
    },
    hoverImages: [
      { file: "painting-2.jpg", style: { objectPosition: "40% 50%" } },
    ],
    hoverText: "Traditional acrylic painting",
  },
  {
    desktop: "md:col-start-2 md:col-span-2 md:row-start-1",
    mobile: "order-1 col-span-2",
    image: {
      file: "kyoto.jpg",
      alt: "Temple and red bridge in Kyoto in autumn",
      style: { objectPosition: "50% 50%", transform: "scale(1.28)", transformOrigin: "38% 80%" },
    },
    hoverImages: [
      { file: "kyoto-2.jpg", style: { objectPosition: "50% 40%" } },
      { file: "kyoto-3.jpg", style: { objectPosition: "50% 15%" } },
    ],
    hoverText: "Country I’d love to visit",
  },
  {
    desktop: "md:col-start-4 md:col-span-2 md:row-start-1 md:row-span-2",
    mobile: "order-7 col-span-2",
    image: {
      file: "paula-scher.jpg",
      alt: "Graphic designer Paula Scher in front of one of her map paintings",
      caption: "Paula Scher",
      style: { objectPosition: "20% 50%", transform: "scale(1.15)", transformOrigin: "50% 35%" },
    },
    hoverImages: [
      { file: "paula-scher-2.jpg", style: { objectPosition: "29% 50%" }, caption: "Annie Atkins" },
      { file: "paula-scher-3.jpg", style: { objectPosition: "47% 50%" }, caption: "Don Norman" },
    ],
    hoverText: "People that inspire me",
  },
  {
    desktop: "md:col-start-6 md:row-start-1",
    mobile: "order-3",
    image: {
      file: "rabo-de-peixe-cut.jpg",
      alt: "Detail of the Rabo de Peixe series poster",
      style: { objectPosition: "50% 50%" },
    },
    hoverImages: [
      { file: "rabo-de-peixe-2.jpg", style: { objectPosition: "42% 50%" } },
      { file: "rabo-de-peixe-3.jpg", style: { objectPosition: "37% 50%" } },
    ],
    hoverText: "A show that stayed in my memory:\nRabo de Peixe",
  },
  {
    desktop: "md:col-start-1 md:col-span-2 md:row-start-2 md:row-span-2",
    mobile: "order-8 col-span-2 row-span-2",
    image: { file: "eva-portrait.jpg", alt: "Portrait of Eva Caldas", style: { objectPosition: "50% 51%" } },
  },
  {
    desktop: "md:col-start-3 md:row-start-2",
    mobile: "order-4",
    image: {
      file: "wednesday.jpg",
      alt: "Wednesday Addams",
      style: { objectPosition: "50% 30%", transform: "scale(1.12)", transformOrigin: "50% 100%" },
    },
    hoverImages: [
      { file: "wednesday-2.jpg", style: { objectPosition: "50% 22%" } },
      { file: "wednesday-3.jpg", style: { objectPosition: "47% 45%" } },
    ],
    hoverText: "My favorite character",
  },
  {
    desktop: "md:col-start-6 md:row-start-2",
    mobile: "order-6",
    image: { file: "painting-3.jpg", alt: "Blue cyanotype print of a lobster", style: { objectPosition: "50% 80%" } },
    hoverImages: [
      { file: "craft-1.jpg", style: { objectPosition: "50% 50%" } },
      { file: "craft-2-pony-bright.jpg", style: { objectPosition: "50% 50%" } },
      { file: "craft-3.jpg", style: { objectPosition: "50% 45%" } },
      { file: "craft-4.jpg", style: { objectPosition: "50% 60%" } },
      { file: "craft-5.jpg", style: { objectPosition: "50% 50%" } },
      { file: "craft-6-close.jpg", style: { objectPosition: "50% 50%" } },
      { file: "craft-7.jpg", style: { objectPosition: "50% 50%" } },
      { file: "craft-9.jpg", style: { objectPosition: "50% 30%" } },
    ],
    hoverText: "Other analog crafts\nI do",
  },
  {
    desktop: "md:col-start-3 md:row-start-3",
    mobile: "order-5",
    image: { file: "procreate-cat.jpg", alt: "Digital painting of a white cat made in Procreate", style: { objectPosition: "50% 40%" } },
    hoverImages: [{ file: "procreate-portrait.jpg", style: { objectPosition: "50% 30%" } }, { file: "procreate-portrait-2.jpg", style: { objectPosition: "50% 30%" } }],
    hoverText: "My digital paintings with Procreate",
  },
  {
    desktop: "md:col-start-4 md:col-span-3 md:row-start-3",
    mobile: "order-6",
    image: {
      file: "rio-de-janeiro.jpg",
      alt: "Ipanema beach in Rio de Janeiro",
      style: { objectPosition: "50% min(0px, calc(60% + 36px))" },
    },
    hoverImages: [
      { file: "rio-de-janeiro-2.jpg", style: { objectPosition: "64% min(0px, calc(50% + 20px))" } },
      { file: "rio-de-janeiro-3.jpg", style: { objectPosition: "43% min(0px, calc(50% + 20px))" } },
    ],
    hoverText: "Now learning Portuguese",
  },
];

const paragraphs = [
  "I believe putting products, services and experiences into the world comes with responsibility. Accessibility and privacy are important parts of how I think about design. I’m especially drawn to areas with social impact, such as education, healthcare, environmental initiatives and public services. And when I’m not designing? I’m probably still making something—drawing, painting, ceramics, jewellery or crochet… or just chilling with Netflix.",
  "I’m a visual thinker who likes turning ideas into something tangible, whether through a sketch, diagram, wireframe or prototype, so others can understand, question and build on them. Having lived in Spain, the UK and Portugal, and worked with colleagues across the US, Hong Kong and India, I’ve learned to embrace different perspectives and ways of doing things. Moving between cultures has made me curious, adaptable and more likely to question assumptions rather than take them for granted. I bring that same mindset to design, combining collaboration and playful ideation with research into what people actually need.",
];

// A tile's photo. Tiles with hoverImages step through them while hovered
// (second state at once, then one every STEP_MS, cross-fading), end on a vintage grape
// frame for hoverText, and go back on leave.
// `auto` plays the same sequence without a hover, for the page's autoplay.
const STEP_MS = 1300;

function TilePhotos({ tile, auto = false }: { tile: Tile; auto?: boolean }) {
  const [state, setState] = useState(0);
  const [hovered, setHovered] = useState(false);
  const extra = tile.hoverImages ?? [];
  const active = hovered || auto;

  useEffect(() => {
    if (!active || (extra.length === 0 && !tile.hoverText)) {
      setState(0);
      return;
    }
    setState(1);
    const timer = window.setInterval(() => {
      // The last state, extra.length + 1, is the vintage grape frame.
      setState((current) => (current <= extra.length ? current + 1 : current));
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [active, extra.length, tile.hoverText]);

  if (!tile.image) return null;
  const layers = [{ file: tile.image.file, style: tile.image.style, caption: tile.image.caption }, ...extra];

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {layers.map((layer, index) => (
        <img
          alt={index === 0 ? tile.image!.alt : ""}
          aria-hidden={index === 0 ? undefined : true}
          className="absolute inset-0 size-full object-cover transition-opacity duration-[600ms] ease-in-out motion-reduce:transition-none"
          key={layer.file}
          src={asset(layer.file)}
          style={{ ...layer.style, opacity: index <= state ? 1 : 0 }}
        />
      ))}
      {layers.map((layer, index) =>
        layer.caption ? (
          <p
            aria-hidden={index === state ? undefined : true}
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pb-4 pt-10 text-left md:px-3 md:pb-3 lg:px-6 font-['Inter','Inter:Regular',Arial,sans-serif] text-[16px] italic leading-[1.3] text-white lg:pb-5 transition-opacity duration-[600ms] ease-in-out motion-reduce:transition-none"
            key={layer.file}
            style={{ opacity: index === state ? 1 : 0 }}
          >
            {layer.caption}
          </p>
        ) : null,
      )}
      {extra.length > 0 || tile.hoverText ? (
        <div
          aria-hidden={tile.hoverText ? undefined : true}
          className="absolute inset-0 flex items-center justify-start bg-[#45364B] p-5 text-left whitespace-pre-line font-['Inter','Inter:Regular',Arial,sans-serif] text-[16px] italic leading-[1.3] text-white md:p-3 md:text-[12px] lg:p-6 lg:text-[16px] transition-opacity duration-[600ms] ease-in-out motion-reduce:transition-none"
          style={{ opacity: state === layers.length ? 1 : 0 }}
        >
          {tile.hoverText}
        </div>
      ) : null}
    </div>
  );
}

const navLink ="rounded border px-2 py-0.5 md:px-[11px] md:py-1";

// Tiles that have a hover sequence, in page order, for the autoplay.
const interactiveTiles = tiles.flatMap((tile, index) => (tile.hoverImages?.length || tile.hoverText ? [index] : []));

// Plays each tile's sequence by itself, one tile after another, in a loop:
// photos every STEP_MS, then the text frame held for a moment. It pauses while
// the pointer is over the mosaic, and stays off for people who ask for
// reduced motion.
function useAutoplay(paused: boolean) {
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduced || interactiveTiles.length === 0) {
      setCurrent(null);
      return;
    }
    let step = 0;
    let timer = 0;
    const play = () => {
      setCurrent(interactiveTiles[step % interactiveTiles.length]);
      timer = window.setTimeout(() => {
        setCurrent(null);
        step += 1;
        timer = window.setTimeout(play, 500);
      }, (tiles[interactiveTiles[step % interactiveTiles.length]].hoverImages?.length ?? 0) * STEP_MS + 2600);
    };
    timer = window.setTimeout(play, 800);
    return () => window.clearTimeout(timer);
  }, [paused]);

  return current;
}

export default function AboutPage() {
  const [pointerInMosaic, setPointerInMosaic] = useState(false);
  const autoTile = useAutoplay(pointerInMosaic);

  return (
    <div className="min-h-screen bg-[#2d2327] font-['Inter:Regular'] text-[#dde3de]">
      <div className="mx-auto max-w-[1440px]">
        <header className="grid grid-cols-[1fr_auto] items-end gap-3 border-b border-[#dde3de] mx-4 py-3 md:mx-[14px] md:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
          <a
            aria-label="Eva Caldas, back to home"
            className={`col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 ${jaro} text-[44px] leading-[1] md:leading-[0.8] md:mb-[0.152em] text-[#dde3de] md:text-[52px]`}
            href="/"
          >
            EVA&nbsp;&nbsp;CALDAS
          </a>
          <nav aria-label="Primary navigation" className="md:col-start-1 md:row-start-1 flex flex-wrap md:flex-nowrap gap-1.5 text-[16px] md:text-[21px]">
            <a className={`${navLink} border-[#dde3de]`} href="/">
              Work
            </a>
            <a className={`${navLink} border-[#dde3de]`} href="/play">
              Play
            </a>
            <a aria-current="page" className={`${navLink} border-[#dde3de] bg-[#dde3de] text-[#2d2327]`} href="/about">
              About
            </a>
            <a className={`${navLink} border-[#dde3de]`} href="#contact">
              Contact
            </a>
          </nav>
          <p className="justify-self-end pb-[3px] text-[16px] text-[#dde3de] md:col-start-3 md:row-start-1 md:pb-[5px] md:text-[21px] md:leading-[32px]">Barcelona</p>
        </header>

        <main>
          {/* Photo mosaic */}
          <div
            onMouseEnter={() => setPointerInMosaic(true)}
            onMouseLeave={() => setPointerInMosaic(false)}
            className="grid grid-flow-dense auto-rows-[44vw] grid-cols-2 gap-2.5 px-4 pt-4 md:auto-rows-[calc((min(100vw,1440px)-88px)/6)] md:grid-cols-6 md:gap-3 md:px-[14px] md:pt-[14px]">
            {tiles.map((tile, index) => (
              <div
                className={`relative isolate overflow-hidden rounded ${tile.desktop} ${
                  tile.mobile === undefined ? "hidden md:block" : tile.mobile
                }`}
                key={index}
                style={{ backgroundColor: tile.image ? "#000" : "transparent" }}
                aria-hidden={tile.image ? undefined : true}
              >
                {tile.image ? <TilePhotos auto={autoTile === index} tile={tile} /> : null}
              </div>
            ))}
          </div>

          {/* Line under the mosaic, matching the one under the header. */}
          <div aria-hidden="true" className="mx-4 mt-4 border-b border-[#dde3de] md:mx-[14px] md:mt-[14px]" />

          {/* About text */}
          <section
            aria-labelledby="about-title"
            className="flex flex-col gap-6 px-4 pb-20 pt-[51px] md:flex-row md:justify-between md:gap-10 md:px-[20px] md:pb-[110px] md:pt-[47px]"
          >
            <h1 className={`${jaro} text-[64px] leading-[0.9] text-[#dde3de] md:text-[90px]`} id="about-title">
              ABOUT
            </h1>
            <div className="flex flex-col gap-[1lh] text-left text-[18px] leading-[1.45] md:w-[871px] md:shrink-0 md:text-[26px] md:leading-[31px]">
              {paragraphs.map((text, index) => (
                <p key={index}>
                  {text}
                </p>
              ))}
            </div>
          </section>
        </main>

      </div>
      <SiteFooter />
    </div>
  );
}
