import { useState, type ReactNode } from "react";
import SiteFooter from "./SiteFooter";

// "AI Playground" page, opened from Play in the menu. Temporary design copied
// from the "Mi portafolio con IA" Figma prototype: three placeholder project
// blocks that reuse the Moonrider copy, to be replaced with the real projects.

const jaro = "font-['Jaro:Regular'] [font-variation-settings:'opsz'_6]";

// A grid image; "sketch" is a second image shown when the first is clicked or tapped.
// fit "contain" shows the whole image on white instead of filling the square.
type GridImage = { src: string; alt: string; sketch?: string; fit?: "contain" };

type PlayProject = {
  name: string;
  // First section heading: the first block uses "OBJECTIVES", the rest "RESEARCH".
  sectionTitle: string;
  showTeam: boolean;
  // Set to false to hide the objectives/research section.
  showResearch?: boolean;
  // Text beside the project name; falls back to the placeholder intro.
  intro?: string;
  // Optional single image shown under the name and intro, before the grid.
  feature?: { src: string; alt: string };
  // Optional 3x3 image grid shown under the name and intro.
  images?: GridImage[];
  // Grey squares standing in for grid images that are still to come.
  placeholders?: number;
  // Number of grid columns; defaults to 3 (a 3x3 grid).
  gridColumns?: 3 | 4;
  // Taller 3:4 grid images instead of squares, for portrait-shaped pictures.
  tallImages?: boolean;
};

// Fashion collection: looks 1-10 from the Firefly series, without look 8, in grid order.
// Each look also has its original teenage sketch, as black and white line art.
const fashionImages = [1, 2, 3, 4, 7, 9, 5, 6, 10].map((look, index) => ({
  src: `/assets/play/fashion-${look}.jpg`,
  alt: `Look ${index + 1} of the AI-generated fashion collection`,
  sketch: `/assets/play/fashion-${look}-sketch.jpg`,
}));

// Mermay series, in grid order (file numbers follow the order the images were made).
const mermayImages = [
  [3, "Mermaid waving through a submarine porthole"],
  [1, "Cartoon seahorse"],
  [2, "Mermaid's hand holding a shell-shaped phone next to a fish"],
  [4, "Merman in a white hat holding a sign that reads Salvem os botos"],
  [5, "Green anglerfish-like creature holding a glowing crystal"],
  [6, "Mermaid in sunglasses relaxing on a boat deck"],
  [9, "Merman photo decorated with stickers and washi tape"],
  [7, "Pixel-art mermaid and fish on an old computer screen"],
  [8, "Painting of a mermaid on a rock beside a mallard duck"],
].map(([file, alt]) => ({
  src: `/assets/play/mermay-${file}.jpg`,
  alt: String(alt),
  sketch: `/assets/play/mermay-${file}-sketch.jpg`,
}));

// Ceramics "lactea" pieces, each on its own, in the order of the source files.
const ceramicsImages = [
  "Ceramic vase shaped like a cow-print milk carton",
  "Ceramic bowl with a sleeping cow face",
  "Cow-spotted ceramic planters in three sizes",
  "Cow-spotted ceramic mug with a cow face",
  "Ceramic juice box with a cow face and a metal straw",
  "Cow-shaped ceramic vase holding a blue rose",
  "Cow-shaped ceramic butter dish with an angry face",
  "Cow ceramic teapot wearing blue glasses",
].map((alt, index) => ({ src: `/assets/play/ceramics-${index + 1}.jpg`, alt }));

// Screen prints, shown whole on white so the paper margins stay.
const screenprintImages: GridImage[] = [
  "Screen print of two beagles in hats with blue, yellow and red shapes",
  "Screen print of a figure with a wolf head sitting on a car, with red patterns",
  "Screen print of a child with a pug head saying Woof, in yellow and green",
].map((alt, index) => ({ src: `/assets/play/screenprint-${index + 1}.jpg`, alt, fit: "contain" as const }));

// Digital portraits painted in Procreate.
const portraitImages: GridImage[] = [
  "Procreate portrait of a smiling man on an orange background",
  "Procreate portrait of a smiling woman on a purple background with leaf shapes",
  "Procreate portrait of a young man in a suit on a yellow-green background",
]
  .map((alt, index) => ({ src: `/assets/play/portrait-${index + 1}.jpg`, alt }))
  .concat([
    { src: "/assets/about/procreate-portrait.jpg", alt: "Procreate portrait of a bearded man on a mustard background" },
    { src: "/assets/about/procreate-cat.jpg", alt: "Procreate portrait of a white cat on a turquoise background" },
    { src: "/assets/about/procreate-portrait-2.jpg", alt: "Procreate portrait of a dark-haired man in a yellow top on an orange background" },
  ]);

const mermayProject: PlayProject = {
  name: "Mermay\nnext level",
  sectionTitle: "RESEARCH",
  showTeam: true,
  showResearch: false,
  intro:
    'Series of colour images generated from my own line sketches created for the Instagram challenge "Mermay" where participants draw mermaids according to the prompts given.',
  images: mermayImages,
};

const projects: PlayProject[] = [
  {
    name: "Photoshoot from childhood sketches",
    sectionTitle: "OBJECTIVES",
    showTeam: false,
    showResearch: false,
    intro:
      "With the intention of mastering AI image generation, I created a mini fashion collection from some sketches I did when I was a teenager and very much into fashion design. I wanted to create something realistic in terms of materials but still had the essence of what I wanted to create at the time.",
    images: fashionImages,
  },
  mermayProject,
  {
    name: "Ideation\nfor ceramics",
    sectionTitle: "RESEARCH",
    showTeam: true,
    showResearch: false,
    intro:
      'Used AI to create a ceramics collection on the theme "lactea" so I can easily visualize and communicate what I actually want to create in the workshop and save time while there.',
    feature: {
      src: "/assets/play/ceramic-milk-series.jpg",
      alt: "Ceramic milk series: cow-themed vases, planters, mugs, a teapot and a butter dish on a workshop table",
    },
    images: ceramicsImages,
    gridColumns: 4,
  },
  {
    name: "Screenprinting",
    sectionTitle: "RESEARCH",
    showTeam: true,
    showResearch: false,
    intro:
      "Hand-made prints using between 3 and 6 colours on watercolour paper. This project consisted of reviving old family photos, adding animal heads to add expressiveness and humour, and to remove their identity.",
    images: screenprintImages,
  },
  {
    name: "Portraits with\nProcreate",
    sectionTitle: "RESEARCH",
    showTeam: true,
    showResearch: false,
    intro:
      "I created some pieces to practise my portrait and Procreate skills, as it is definitely less messy than oil or acrylic painting, plus there is much less equipment to carry around.",
    images: portraitImages,
    tallImages: true,
  },
];

const intro =
  "Our app helps young wheelchair users enjoy the nightlife in Barcelona in a comfortable, safe and efficient way, allowing them to integrate with other young people and be free and independent.";

const objectives = [
  "Help people with disabilities enjoy nightlife in Barcelona",
  "Promote inclusive social spaces",
  "Create a network of information and verification in real time",
  "Create and inclusive, efficient and trustable tool",
  "Create an user experience adapted to the needs and preferences of the user",
];

const team =
  "We were a team of four designers with different levels of expertise. Each one took one of two research topics that we synchronised at several times. All of us together took decisions on the user experience, interactions and visual design.";

const methods = [
  [
    "Observation of people with disabilities on public transport, the street and what they have to say on social media.",
    "Interviews with people with temporary or permanent disabilities",
  ],
  [
    "Desk research, reports and talks from associations and communities that fight for accessibility",
    "Benchmarking of digital services that operate in the leisure sector or have accessibility functionalities.",
  ],
];

function SectionTitle({ children }: { children: ReactNode }) {
  return <h3 className={`${jaro} text-[44px] uppercase leading-[1] text-[#dde3de] md:text-[64px]`}>{children}</h3>;
}

function Subtitle({ children }: { children: ReactNode }) {
  return <h4 className={`${jaro} text-[30px] leading-[1.1] text-[#dde3de] md:text-[52px]`}>{children}</h4>;
}

// A grid image with a second view: clicking or tapping switches between the photo
// and its sketch, and two dots at the bottom show which of the two is on screen.
function SwitchImage({ image }: { image: GridImage & { sketch: string } }) {
  const [showSketch, setShowSketch] = useState(false);
  return (
    <button
      aria-label={showSketch ? `Show the photo of ${image.alt.toLowerCase()}` : `Show the original sketch of ${image.alt.toLowerCase()}`}
      className="relative block aspect-square w-full overflow-hidden rounded bg-white"
      onClick={() => setShowSketch((value) => !value)}
      type="button"
    >
      <img
        alt={image.alt}
        className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-300 ${showSketch ? "opacity-0" : "opacity-100"}`}
        loading="lazy"
        src={image.src}
      />
      <img
        alt={`Original sketch of ${image.alt.toLowerCase()}`}
        className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${showSketch ? "opacity-100" : "opacity-0"}`}
        loading="lazy"
        src={image.sketch}
      />
      <span aria-hidden="true" className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/35 px-2 py-1.5 md:bottom-3">
        <span className={`size-1.5 rounded-full md:size-2 ${showSketch ? "bg-white/45" : "bg-white"}`} />
        <span className={`size-1.5 rounded-full md:size-2 ${showSketch ? "bg-white" : "bg-white/45"}`} />
      </span>
    </button>
  );
}

function ProjectBlock({ project }: { project: PlayProject }) {
  // Space below each project, and above it the same 56px gap the first project has under the header line.
  return (
    <article aria-label={project.name.replace("\n", " ")} className="flex flex-col pb-16 not-first:pt-8 md:pb-[120px] md:not-first:pt-[56px]">
      <div className="flex flex-col gap-6 md:flex-row md:justify-between md:gap-10">
        <h2 className={`${jaro} whitespace-pre-line text-[56px] uppercase leading-[0.9] text-[#dde3de] md:text-[96px]`}>{project.name}</h2>
        {/* md:mt-[9px] lines the intro's capitals up with the top of the title's letters. */}
        <p className="indent-10 text-[18px] leading-[1.4] md:mt-[9px] md:w-[454px] md:shrink-0 md:indent-[166px] md:text-justify md:text-[26px] md:leading-[31px]">
          {project.intro ?? intro}
        </p>
      </div>

      {project.feature ? (
        <img
          alt={project.feature.alt}
          className="mt-10 aspect-square w-full rounded object-cover md:mx-auto md:mt-[80px] md:w-1/2"
          loading="lazy"
          src={project.feature.src}
        />
      ) : null}

      {/* Image grid (3 or 4 columns): the project's images first, then any grey squares for images still to come. */}
      {project.images || project.placeholders ? (
        <div className={`grid ${project.gridColumns === 4 ? "grid-cols-4" : "grid-cols-3"} gap-2 pt-10 md:gap-4 md:pt-[80px]`}>
          {project.images?.map((image) =>
            image.sketch ? (
              <SwitchImage image={{ ...image, sketch: image.sketch }} key={image.src} />
            ) : (
              <img
                alt={image.alt}
                className={`${project.tallImages ? "aspect-[3/4]" : "aspect-square"} w-full rounded ${image.fit === "contain" ? "bg-white object-contain" : "object-cover object-top"}`}
                key={image.src}
                loading="lazy"
                src={image.src}
              />
            ),
          )}
          {Array.from({ length: project.placeholders ?? 0 }, (_, index) => (
            <div aria-hidden="true" className="aspect-square w-full rounded bg-[#e6e6e6]" key={`placeholder-${index}`} />
          ))}
        </div>
      ) : null}

      {project.showResearch !== false ? (
        <div className="flex flex-col gap-6 pt-16 md:gap-8 md:pt-[110px]">
          <SectionTitle>{project.sectionTitle}</SectionTitle>
          <div className="flex flex-col gap-5 md:max-w-[690px]">
            <Subtitle>Objectives and team</Subtitle>
            <ol className="list-decimal ps-6 md:ps-9">
              {objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            {project.showTeam ? <p>{team}</p> : null}
          </div>
          <div className="flex flex-col gap-5">
            <Subtitle>Methods</Subtitle>
            <div className="grid gap-4 md:grid-cols-2 md:gap-16 md:pt-10">
              {methods.map((column, index) => (
                <ul className="list-disc ps-6 md:ps-[68px] md:pe-8" key={index}>
                  {column.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}

const navLink = "rounded border px-2 py-0.5 md:px-[11px] md:py-1";

export default function PlayPage() {
  return (
    <div className="min-h-screen bg-[#2d2327] font-['Inter:Regular'] text-[17px] leading-[1.45] text-[#dde3de] md:text-[24px] md:leading-[31px]">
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
            <a aria-current="page" className={`${navLink} border-[#dde3de] bg-[#dde3de] text-[#2d2327]`} href="/play">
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

        <main className="flex flex-col px-4 pb-16 md:px-[14px] md:pb-8">
          <h1 className="sr-only">AI Playground</h1>

          <div className="mt-8 flex flex-col divide-y divide-[#dde3de] md:mt-[56px]">
            {projects.map((project, index) => (
              <ProjectBlock key={`${index}-${project.name}`} project={project} />
            ))}
          </div>
        </main>
      </div>

      <div className="mt-10 md:mt-8">
        <SiteFooter />
      </div>
    </div>
  );
}
