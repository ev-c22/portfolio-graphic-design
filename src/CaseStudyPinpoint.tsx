import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import SiteFooter from "./SiteFooter";

// Pinpoint case study, built from the Figma frame "Pinpoint" (node 91:1601).
// Desktop matches the 1440px design; below 768px everything stacks into one column.

const asset = (file: string) => `/assets/pinpoint/${file}`;

const jaro = "font-['Jaro:Regular'] [font-variation-settings:'opsz'_6]";
const avenir = "font-[Avenir,'Avenir_Next',Inter,Arial,sans-serif]";
const bodyText = "text-[17px] leading-[1.45] tracking-[-0.53px] md:text-[24px] md:leading-[31px]";
const captionText = "font-[Avenir,'Inter'] font-light text-[14px] leading-[1.2] text-[#dde3de] md:text-[16px]";
const navLink = "rounded border px-2 py-0.5 md:px-[11px] md:py-1";

// Diamond gradient behind the hero, exported from Figma.
const heroBackground =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1412 634' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><g transform='matrix(47.55 109.1 -242.98 105.9 706 317)' opacity='1'><rect height='46.871' width='91.426' fill='url(%23grad)' id='quad' shape-rendering='crispEdges'/><use href='%23quad' transform='scale(1 -1)'/><use href='%23quad' transform='scale(-1 1)'/><use href='%23quad' transform='scale(-1 -1)'/></g><defs><linearGradient id='grad' gradientUnits='userSpaceOnUse' x2='5' y2='5'><stop stop-color='rgba(78,135,151,1)' offset='0'/><stop stop-color='rgba(63,110,123,1)' offset='0.26442'/><stop stop-color='rgba(44,77,86,1)' offset='0.63221'/><stop stop-color='rgba(25,44,49,1)' offset='1'/></linearGradient></defs></svg>\")";

type CropBox = { width: string; height: string; left: string; top: string };
const crop = (width: string, height: string, left: string, top: string): CropBox => ({ width, height, left, top });

// Shows the part of a large Figma image that the design frames, at any size.
function Crop({
  src,
  alt,
  ratio,
  crop: box,
  className = "",
  style,
}: {
  src: string;
  alt: string;
  ratio: string;
  crop: CropBox;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: ratio, ...style }}>
      <img alt={alt} className="absolute max-w-none" decoding="async" loading="lazy" src={src} style={box} />
    </div>
  );
}

const meta = [
  ["Industry", "Education"],
  ["Project type", "App & Branding"],
  ["Role", "UX/UI & Graphic Designer"],
  ["Organisation", "Pearson"],
  ["Location", "London"],
];

// App screen recordings, played one after the other (then back to the first) while the row is on screen.
const appVideos = [
  ["app-onboarding.mp4", "Onboarding"],
  ["app-dashboard.mp4", "Menu and dashboard"],
  ["app-leaderboard.mp4", "Leaderboard"],
  ["app-how-to-play.mp4", "How to play"],
  ["app-game.mp4", "Game"],
];

function AppVideos() {
  const rowRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  // Only the current video plays; the others wait on their first frame.
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === current && onScreen) video.play().catch(() => {});
      else video.pause();
    });
  }, [current, onScreen]);

  const playNext = (index: number) => {
    const video = videoRefs.current[index];
    if (video) video.currentTime = 0;
    setCurrent((index + 1) % appVideos.length);
  };

  return (
    <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 md:mt-4 md:grid-cols-5 md:gap-6" ref={rowRef}>
      {appVideos.map(([src, label], index) => (
        <figure className="flex flex-col gap-3" key={src}>
          <div className="overflow-hidden rounded-[20px] border border-[#dde3de]">
            <video
              aria-label={`Pinpoint Play app: ${label.toLowerCase()}`}
              className="block aspect-[360/640] w-full bg-[#00566b] object-cover"
              muted
              onEnded={() => playNext(index)}
              playsInline
              preload="metadata"
              ref={(video) => {
                videoRefs.current[index] = video;
              }}
              src={asset(`video/${src}`)}
            />
          </div>
          <figcaption className={captionText}>{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className={`${jaro} px-4 pb-4 pt-10 text-[44px] leading-[1] text-[#dde3de] md:pt-16 md:text-[64px] md:leading-[84px]`}>
      {children}
    </h2>
  );
}

function Subtitle({ children }: { children: ReactNode }) {
  return <h3 className={`${jaro} text-[30px] leading-[1.1] text-[#dde3de] md:text-[52px] md:leading-[84px]`}>{children}</h3>;
}

export default function CaseStudyPinpoint() {
  return (
    <div className="min-h-screen bg-[#2d2327] font-['Inter:Regular'] text-[#dde3de]">
      <div className="mx-auto max-w-[1440px] overflow-x-clip">
        <header className="grid grid-cols-[1fr_auto] items-end gap-3 border-b border-[#dde3de] mx-4 py-3 md:mx-[14px] md:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)]">
          <a
            aria-label="Eva Caldas, back to home"
            className={`col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 ${jaro} text-[44px] leading-[1] md:leading-[0.8] md:mb-[0.152em] text-[#dde3de] md:text-[52px]`}
            href="/"
          >
            EVA&nbsp;&nbsp;CALDAS
          </a>
          <nav aria-label="Primary navigation" className="md:col-start-1 md:row-start-1 flex flex-wrap md:flex-nowrap gap-1.5 text-[16px] text-[#dde3de] md:text-[21px] md:leading-[32px]">
            <a aria-current="page" className={`${navLink} border-[#dde3de] bg-[#dde3de] text-[#2d2327]`} href="/">
              Work
            </a>
            <a className={`${navLink} border-[#dde3de]`} href="/play">
              Play
            </a>
            <a className={`${navLink} border-[#dde3de]`} href="/about">
              About
            </a>
            <a className={`${navLink} border-[#dde3de]`} href="#contact">
              Contact
            </a>
          </nav>
          <p className="justify-self-end pb-[3px] text-[16px] text-[#dde3de] md:col-start-3 md:row-start-1 md:pb-[5px] md:text-[21px] md:leading-[32px]">Barcelona</p>
        </header>

        <main className="flex flex-col md:pb-[28px]">
          {/* Hero: teal panel with the Marketing Style Guide mock-up between the two characters. */}
          <div
            className="relative mx-4 mt-4 aspect-[1412/634] overflow-hidden rounded bg-[#2c4d56] md:mx-[14px] md:mt-[14px]"
            style={{ backgroundImage: heroBackground, backgroundSize: "100% 100%" }}
          >
            <Crop
              alt="Pinpoint Marketing Style Guide brochure"
              className="!absolute"
              crop={crop("169.41%", "213.05%", "-34.17%", "-50.02%")}
              ratio="754 / 450"
              src={asset("1f504.png")}
              style={{ left: "25%", top: "16.8%", width: "50%" }}
            />
            <img
              alt=""
              className="absolute object-cover"
              src={asset("5c927.png")}
              style={{ left: "80.5%", top: "50.16%", width: "16.08%", height: "31.55%" }}
            />
            <img
              alt=""
              className="absolute object-cover"
              src={asset("3ec05.png")}
              style={{ left: "3.5%", top: "50.16%", width: "16.08%", height: "31.55%" }}
            />
          </div>

          {/* Overview */}
          <dl
            className={`${avenir} mx-4 mt-4 border-y border-[#dde3de] grid grid-cols-2 gap-x-4 gap-y-3 py-3 text-[15px] leading-[1.35] md:mx-[14px] md:mt-[14px] md:px-[5px] md:flex md:justify-between md:py-[6px] md:text-[24px] md:leading-[32px]`}
          >
            {meta.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="font-black md:font-[800]">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Intro */}
          <section className="mt-10 flex flex-col gap-6 px-4 md:mt-[53px] md:flex-row md:justify-between md:px-[19.5px]">
            <div className="flex flex-col gap-4 md:w-[755px]">
              <h1 className={`${jaro} text-[56px] uppercase leading-[0.9] md:text-[96px] md:leading-[84px]`}>Pinpoint</h1>
              <p className={`${jaro} text-[32px] leading-[1.1] md:w-[824px] md:text-[52px] md:leading-[52px]`}>
                Branding for primary school resources
              </p>
            </div>
            <p className="font-['Inter:Medium'] text-[19px] font-medium leading-[1.35] tracking-[-0.53px] text-[#dde3de] md:w-[454px] md:text-justify md:text-[27px] md:leading-[31px] md:[text-indent:2.6em]">
              Visual identity for the new series of products for primary schools, Pinpoint, by Pearson. They are specific
              resources for teachers, starting with two subjects, English and Maths.
            </p>
          </section>

          {/* Branding */}
          <section className="flex flex-col">
            <SectionTitle>BRANDING</SectionTitle>
            <div className="flex flex-col gap-4 px-4">
              <Subtitle>Logos</Subtitle>
              {/* Text on the left, the logo on its blue background to the right. */}
              <div className="flex flex-col gap-6 pb-6 md:flex-row md:items-start md:gap-10 md:pb-[44px]">
                <p className={`${bodyText} md:w-[560px] md:shrink-0 lg:w-[697px]`}>
                  This series were in need of a base logo that could be adapted to each subcategory. The shape comes from
                  the “p” of pinpoint and the shape of a pin on a map. It can be used on its own as an icon. However it’s
                  most commonly seen with the word “pinpoint” next to it. Below it can be seen how it works in the covers of
                  the different resources.
                </p>
                <img
                  alt="Pinpoint logo: a yellow map pin shaped like a p above the word pinpoint, on dark blue"
                  className="aspect-[1702/982] w-full min-w-0 max-w-[480px] object-cover md:ml-auto md:flex-1"
                  loading="lazy"
                  src={asset("logo-on-blue.jpg")}
                />
              </div>

              <div className="mx-auto mt-4 flex w-full max-w-[1082px] flex-col items-center gap-6 md:mt-0 md:gap-8">
                {/* Natural aspect ratio so the drop shadow hugs the sheet, like the covers below. */}
                <img
                  alt="Pinpoint logo variations for English and Maths"
                  className="h-auto w-full max-w-[712px] shadow-[2px_4px_10px_rgba(0,0,0,0.3)]"
                  loading="lazy"
                  src={asset("8857c.jpg")}
                />
                <Crop
                  alt="Pinpoint resource covers"
                  className="w-full"
                  crop={crop("109.65%", "100%", "-4.83%", "0%")}
                  ratio="1036 / 639"
                  src={asset("9c4cd.png")}
                />
              </div>

              <div className="mt-6 md:mt-0">
                <Subtitle>Style Guidelines</Subtitle>
              </div>
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-10">
                <p className={`${bodyText} md:w-[438px] md:shrink-0`}>
                  I put together a style guide for the Pinpoint marketing materials and another for the teacher resources. I
                  also provided a library of characters and cover templates so any other designer could create them in the
                  future.
                </p>
                <Crop
                  alt="Pinpoint style guide spreads"
                  className="w-full md:w-[849px]"
                  crop={crop("132.26%", "164.48%", "-16.06%", "-37.67%")}
                  ratio="849 / 512"
                  src={asset("b7255.png")}
                />
              </div>
            </div>
          </section>

          {/* Characters, packaging and app */}
          <section className="mt-6 flex flex-col gap-4 px-4">
            <Subtitle>Characters</Subtitle>
            {/* Same scale for both rows (Maths 1759px wide vs English 2796px), so the circles match. The English image has room on the left equal to the mice tails on the right, so both blocks of circles sit centred. */}
            <div className="flex flex-col items-center gap-2 md:gap-4">
              <img alt="Pinpoint English characters" className="h-auto w-full" loading="lazy" src={asset("c9ae0.png")} />
              <img alt="Pinpoint Maths characters" className="h-auto w-[62.91%]" loading="lazy" src={asset("a97db.png")} />
            </div>

            <figure className="mt-4 flex flex-col gap-3 text-left md:mt-6">
              <video
                aria-label="Video presentation of the character helpers and their skills"
                className="block aspect-video w-full rounded bg-[#009a99]"
                controls
                playsInline
                poster={asset("characters-poster.jpg")}
                preload="metadata"
                src={asset("video/characters.mp4")}
              />
              <figcaption className={captionText}>Video presentation of the character helpers and their skills</figcaption>
            </figure>

            <div className="mt-6 md:mt-0">
              <Subtitle>Packaging</Subtitle>
            </div>
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-[241px]">
              <p className={`${bodyText} md:w-[697px]`}>
                The resources also included cards and their box, which I designed and prepared the file for printing.
              </p>
              <Crop
                alt="Pinpoint Maths card box"
                className="mx-auto w-[80%] max-w-[424px] md:mx-0 md:w-[424px]"
                crop={crop("211.02%", "119.89%", "-47.25%", "-13.13%")}
                ratio="424 / 533"
                src={asset("5c311.png")}
              />
            </div>

            <div className="mt-6 md:mt-0">
              <Subtitle>App</Subtitle>
            </div>
            <p className={`${bodyText} md:max-w-[697px]`}>
              Because of a company internal competition, we designed a prototype for a Pinpoint digital product, a gamified
              learning experience for kids and their classmates.
            </p>
            {/* Five screen recordings of the prototype, cut from one walkthrough video. */}
            <AppVideos />
            {/* The app on a phone, moved here from the hero. */}
            <Crop
              alt="Pinpoint app on a phone"
              className="mx-auto mt-6 w-[80%] max-w-[512px] md:mt-10"
              crop={crop("249.84%", "110.75%", "-28.44%", "0%")}
              ratio="512 / 587"
              src={asset("0ef50.png")}
            />
          </section>

          {/* Final reflections */}
          <section className="flex flex-col pb-16 md:pb-8">
            <SectionTitle>FINAL REFLECTIONS</SectionTitle>
            <div className={`${bodyText} flex flex-col gap-6 px-4 md:flex-row md:gap-[100px]`}>
              <p className="text-pretty md:w-[602px]">
                Pinpoint brings together branding and digital product design to create a cohesive experience where the visual
                identity and the app complement and reinforce one another. The result is a flexible brand that adapts across
                marketing materials, learning resources, and online and offline assets, with a distinct personality and playful
                characters that extend naturally into an intuitive digital experience.
              </p>
              <p className="text-pretty md:w-[531px]">
                This project strengthened my ability to balance visual playfulness with accessibility and usability, ensuring
                that design decisions reflect the brand’s identity while supporting children in learning through play. It also
                encouraged me to think in systems, creating a flexible visual framework that allows other designers to develop
                new characters and materials independently while maintaining brand consistency.
              </p>
            </div>
          </section>
        </main>

      </div>
      <SiteFooter />
    </div>
  );
}
