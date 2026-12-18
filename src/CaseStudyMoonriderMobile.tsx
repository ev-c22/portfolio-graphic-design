import { useEffect, useState, type ReactNode } from "react";
import CaseStudyMoonrider, {
  heroBackground,
} from "./CaseStudyMoonrider";
import SiteFooter from "./SiteFooter";

// Mobile version of the Moonrider case study. Same content and images as the
// desktop page (exported from Figma Make), laid out in a single readable column.

const asset = (file: string) => `/assets/moonrider/${file}`;

const MOBILE_QUERY = "(max-width: 767px)";

// Picks the mobile layout on narrow screens and the desktop design otherwise.
export function MoonriderPage() {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isMobile ? <CaseStudyMoonriderMobile /> : <CaseStudyMoonrider />;
}

const jaro = "font-['Jaro:Regular'] [font-variation-settings:'opsz'_6]";
const sofia = "font-['Sofia_Sans_Extra_Condensed:Medium'] uppercase";

const heroScreens = ["12f74.png", "32e3f.png", "d64c7.png", "6ee1d.png"];

const meta = [
  ["Industry", "Education"],
  ["Project type", "Look & Feel"],
  ["Role", "Graphic Designer"],
  ["Organisation", "Pearson"],
  ["Location", "London"],
];

const objectives = [
  "Help people with disabilities enjoy nightlife in Barcelona",
  "Promote inclusive social spaces",
  "Create a network of information and verification in real time",
  "Create and inclusive, efficient and trustable tool",
  "Create an user experience adapted to the needs and preferences of the user",
];

const methods: ReactNode[] = [
  <>
    <strong className="font-['Inter'] font-bold">Observation</strong> of people with disabilities on
    public transport, the street and what they have to say on social media.
  </>,
  <>
    <strong className="font-['Inter'] font-bold">Interviews</strong> with people with temporary or
    permanent disabilities
  </>,
  <>
    <strong className="font-['Inter'] font-bold">Desk research</strong>, reports and talks from
    associations and communities that fight for accessibility
  </>,
  <>
    <strong className="font-['Inter'] font-bold">Benchmarking</strong> of digital services that
    operate in the leisure sector or have accessibility functionalities.
  </>,
];

// Research boards: detailed images, so each one opens full size on tap.
// `intro` is an optional paragraph shown just before that image.
// `title` is drawn over the image's top-left corner, matching the titles baked into the other boards.
const researchBoards: { file: string; alt: string; intro?: string; title?: string }[] = [
  {
    file: "7dc09.png",
    alt: "Benchmark research comparing Moonrider with other apps",
    intro:
      "There was no similar app on the market so the benchmarking was done against the functionalities of other apps of the leisure sector.",
  },
  {
    file: "a9532.png",
    alt: "Personas: Ana Amat (user) and Ruth Sánchez (collaborator)",
    intro:
      "As one of the aims is to integrate people with disabilities with people without them two personas were created: Ana, a user with mobility issues, and Ruth, her friend without mobility issues. Both of them are involved, in different ways, to create a party plan that is fun and safe for both of them.",
  },
  { file: "fe872.png", alt: "Ana's user flow" },
  { file: "abeda.png", alt: "Ruth's user flow" },
  {
    file: "ca2e4.png",
    alt: "User journey and empathy map for Ana and Ruth",
    intro:
      "In order to understand the personas better we created user flows and user journeys with empathy maps.",
  },
  {
    file: "8756c.png",
    alt: "Moonrider app flow diagram",
    title: "Árbol de navegación",
    intro: "The navigation tree gives us a clear image of how the users can move in the app.",
  },
];

const insights = [
  "Current apps aren’t satisfying",
  "Gap between legislation and its application",
  "Negative emotions",
  "Wish to participate in the solutions",
  "Community is important to keep service updated but has limitations",
];

const functionalities = [
  "Custom profile",
  "Route and space visualisation",
  "Create and save plans",
  "Verified opinions",
  "Real time updates",
];

// Crops of the tall accessibility screen, matching the desktop design.
const accessibilityCrops = [
  { ratio: "248 / 516", height: "386.71%", top: "-3.43%" },
  { ratio: "248 / 336", height: "593.88%", top: "-158.85%" },
  { ratio: "248 / 397", height: "502.63%", top: "-221.09%" },
  { ratio: "251 / 442", height: "451.46%", top: "-289.3%" },
  { ratio: "251 / 254", height: "785.61%", top: "-678.63%" },
];

const primaryColors = ["#7200c4", "#444444", "#292929", "#040F0F"];
const secondaryColors = ["#86BBD8", "#9EE493", "#EB4C38"];
const componentIcons = ["24b83.svg", "0fa78.svg", "7489c.svg", "d0501.svg", "97cd8.svg", "dc0cc.svg", "454d1.svg"];

const improvements = [
  "Complete flows",
  "User tests",
  "Front/Back-end development",
  "Social aspect",
  "Accessibility for users with other types of disabilities",
  "Network of accessible venues",
  "AI for routes, suggestions and customer services",
  "Footprint optimization",
];

const outcomeScreens = ["780f9.png", "d1c72.png", "f4b20.png"];

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className={`${jaro} text-[44px] leading-[1] text-[#dde3de]`}>{children}</h2>;
}

function Subtitle({ children }: { children: ReactNode }) {
  return <h3 className={`${jaro} text-[30px] leading-[1.1] text-[#dde3de]`}>{children}</h3>;
}

function Bullets({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={`${ordered ? "list-decimal" : "list-disc"} space-y-1 ps-6`}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </List>
  );
}

// Horizontal strip that scrolls sideways, snapping to each item.
function ScrollStrip({ children }: { children: ReactNode }) {
  return (
    <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
      {children}
    </div>
  );
}

function BrandingLabel({ children }: { children: ReactNode }) {
  return <p className={`${sofia} text-[36px] leading-[1] text-[#dde3de]`}>{children}</p>;
}

function CaseStudyMoonriderMobile() {
  return (
    <div className="moonrider-page min-h-screen bg-[#2d2327] font-['Inter:Regular'] text-[17px] leading-[1.45] text-[#dde3de]">
      <header className="grid grid-cols-[1fr_auto] items-end gap-3 border-b border-[#dde3de] mx-4 pb-3 pt-3">
        <a
          aria-label="Eva Caldas, back to home"
          className={`col-span-2 ${jaro} text-[44px] leading-[1] text-[#dde3de]`}
          href="/"
        >
          EVA&nbsp;&nbsp;CALDAS
        </a>
        <nav aria-label="Primary navigation" className="flex flex-wrap gap-1.5 text-[16px]">
          <a aria-current="page" className="rounded border border-[#dde3de] bg-[#dde3de] px-2 py-0.5 text-[#2d2327]" href="/">
            Work
          </a>
          <a className="rounded border border-[#dde3de] px-2 py-0.5" href="/play">
            Play
          </a>
          <a className="rounded border border-[#dde3de] px-2 py-0.5" href="/about">
            About
          </a>
          <a className="rounded border border-[#dde3de] px-2 py-0.5" href="#contact">
            Contact
          </a>
        </nav>
        <p className="justify-self-end pb-[3px] text-[16px] text-[#dde3de]">Barcelona</p>
      </header>

      <main className="flex flex-col gap-14 px-4 pb-24 pt-4">
        {/* Hero */}
        <section aria-label="Moonrider app" className="-mb-10 flex flex-col gap-3">
          <div className="aspect-[1412/634] overflow-hidden rounded" style={{ backgroundImage: heroBackground, backgroundSize: "cover" }}>
            <img alt="Electrotechnical Installation and Maintenance handbooks, 3D mock-up" className="apprenticeships-real size-full object-cover" src="/assets/apprenticeships/hero.jpg" />
          </div>
        </section>

        {/* Overview */}
        <section className="flex flex-col gap-6">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#dde3de] py-4 text-[15px]">
            {meta.map(([label, value]) => (
              <div key={label}>
                <dt className="text-[#dde3de]/60">{label}</dt>
                <dd className="font-[Arial,sans-serif] font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <h1 className={`${jaro} text-[48px] leading-[0.9] text-[#dde3de]`}>APPRENTICESHIPS</h1>
        </section>

        {/* Research */}
        <section className="flex flex-col gap-8">
          <SectionTitle>BRIEFING</SectionTitle>

          <div className="flex flex-col gap-4">
            <p>Look and feel for a new series of books aimed to be support for adults that are learning a trade on the job.</p>
          </div>
        </section>

        {/* Design */}
        <section className="flex flex-col gap-8">
          <SectionTitle>DESIGN</SectionTitle>

          <div className="flex flex-col gap-4">
            <p>
              I created a moodboard and a presentation for the creative process, where I added concepts, competitors,
              references, inspiration and early mock-ups to show the editors in charge of the project and get their
              feedback.
            </p>
            <p>
              My job included the design of the covers, with guidelines so other designers could pick up the design of
              new covers in the future, the inner page templates, image sourcing, directions for diagrams and
              illustrations, and the creation of digital assets, some of them with basic animations.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <Subtitle>Covers</Subtitle>
            <p>There were three fields for Apprenticeships with several qualifications each.</p>
            <img alt="Apprenticeships handbook covers" className="apprenticeships-real w-[86%]" src="/assets/apprenticeships/covers.webp" />
          </div>

          <div className="flex flex-col gap-4">
            <Subtitle>Inner Pages</Subtitle>
            <p>Each qualification had slightly different needs, which were reflected in the features and the types of images or diagrams.</p>
            <div className="flex flex-col gap-4">
              <img alt="Adult Care handbook spreads" className="apprenticeships-real w-full" src="/assets/apprenticeships/spreads-adult-care.webp" />
              <img alt="Electrotechnical handbook spreads" className="apprenticeships-real w-full" src="/assets/apprenticeships/spreads-electrotechnical.webp" />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Subtitle>Digital Assets</Subtitle>
            <p>Apply the look and feel to digital assets like the digital library thumbnails or intros and outros for instructional videos.</p>
            <img alt="Apprenticeships digital resource icons" className="apprenticeships-real w-[87%]" src="/assets/apprenticeships/digital-icons.webp" />
            <img alt="Electrotechnical Book A intro screen" className="apprenticeships-real w-full" src="/assets/apprenticeships/intro-screen.jpg" />
          </div>
        </section>

        {/* Outcomes */}
        <section className="flex flex-col gap-8">
          <SectionTitle>FINAL REFLECTIONS</SectionTitle>
          <div className="flex flex-col gap-4">
            <p>This project was an opportunity to explore how design can improve the learning experience of working adults pursuing new qualifications aligned with the demands of the job market.</p>
            <p>Throughout the process, I gained a deeper understanding of designing for learning, highlighting the importance of adapting the experience to the specific needs of the audience. One of the main challenges was sourcing imagery for highly conceptual and abstract content, which encouraged me to explore creative alternatives beyond our usual image library.</p>
            <p>The final design aims to create an accessible and engaging experience that complements on-the-job learning, accommodating busy schedules and learners with diverse educational backgrounds and levels of academic confidence.</p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
