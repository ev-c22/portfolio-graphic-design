import { Fragment, useState, type ReactNode } from "react";
import SiteFooter from "./SiteFooter";

// A big spread with thumbnails under it; clicking a thumbnail swaps it with the big one.
function SwapSpread({ images }: { images: { src: string; alt: string }[] }) {
  const [order, setOrder] = useState(images);
  const [main, ...rest] = order;
  const swap = (index: number) => setOrder(order.map((image, i) => (i === 0 ? order[index] : i === index ? main : image)));
  return (
    <>
      {/* The box keeps one shape, so the thumbnails do not move when the spread changes. */}
      <img alt={main.alt} className="block aspect-[2000/1435] w-full rounded object-contain" src={main.src} />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {rest.map((image, i) => (
          <button aria-label={`Show large: ${image.alt}`} className="block cursor-pointer" key={image.src} onClick={() => swap(i + 1)} type="button">
            <img alt={image.alt} className="block aspect-[1278/780] w-full rounded object-cover" loading="lazy" src={image.src} />
          </button>
        ))}
      </div>
    </>
  );
}

// Placeholder case study page with the same structure as Moonrider.
// Grey boxes stand in for images and videos, lorem ipsum for the text,
// until the real content is ready. Responsive: one column on mobile.

const jaro = "font-['Jaro:Regular'] [font-variation-settings:'opsz'_6]";

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const LOREM_LONG =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const loremList = (count: number) =>
  [
    "Lorem ipsum dolor sit amet",
    "Consectetur adipiscing elit",
    "Sed do eiusmod tempor incididunt",
    "Ut labore et dolore magna aliqua",
    "Quis nostrud exercitation ullamco",
    "Duis aute irure dolor in reprehenderit",
    "Excepteur sint occaecat cupidatat",
    "Sunt in culpa qui officia deserunt",
  ].slice(0, count);

const metaLabels = ["Industry", "Project type", "Role", "Organisation", "Location"];

// Grey box standing in for an image or a video.
function Placeholder({
  kind = "image",
  className = "",
}: {
  kind?: "image" | "video";
  className?: string;
}) {
  return (
    <div
      aria-label={`${kind === "video" ? "Video" : "Image"} placeholder`}
      className={`flex items-center justify-center rounded bg-[#e6e6e6] text-[#9a9a9a] ${className}`}
      role="img"
    >
      {kind === "video" ? (
        <svg aria-hidden="true" className="size-12" viewBox="0 0 48 48">
          <circle cx="24" cy="24" fill="none" r="22" stroke="currentColor" strokeWidth="2" />
          <path d="M19 15l14 9-14 9z" fill="currentColor" />
        </svg>
      ) : (
        <svg aria-hidden="true" className="size-10" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 48 48">
          <rect height="32" rx="3" width="40" x="4" y="8" />
          <circle cx="16" cy="19" r="4" />
          <path d="M4 36l12-11 9 8 7-6 12 10" />
        </svg>
      )}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className={`${jaro} text-[44px] leading-[1] text-[#dde3de] md:text-[64px]`}>{children}</h2>;
}

function Subtitle({ children }: { children: ReactNode }) {
  return <h3 className={`${jaro} text-[30px] leading-[1.1] text-[#dde3de] md:text-[52px]`}>{children}</h3>;
}

function Bullets({ items, ordered = false }: { items: string[]; ordered?: boolean }) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={`${ordered ? "list-decimal" : "list-disc"} space-y-1 ps-6 md:ps-9`}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  );
}

// Images shown side by side, two per row.
function ImagePair({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4">
      {images.map((image) => (
        <img alt={image.alt} className="block w-full rounded" key={image.src} loading="lazy" src={image.src} />
      ))}
    </div>
  );
}

const navLink = "rounded border px-2 py-0.5 md:px-[11px] md:py-1";

// Optional hero animation; the area around it is filled with its background colour.
type HeroVideo = { src: string; background: string; label: string };

// Optional replacement for the second Briefing block: its own heading and full-width images.
type MethodsBlock = {
  title: string;
  images: { src: string; alt: string; width?: string; caption?: string }[];
  text?: string;
  imageWidth?: string;
};

// showPhones: false drops the phone-screen placeholders (for projects that are not apps).
export default function CaseStudyTemplate({
  name,
  heroVideo,
  heroImage,
  cover,
  showPhones = true,
  methods,
  insights,
  digitalAssets,
  intro,
  branding,
  functionalitiesImages,
  functionalitiesText,
  brandingText,
  briefing,
  showFunctionalities = true,
  designFirst = false,
  hidePlaceholders = false,
  showInsights = true,
  hideObjectives = false,
  functionalitiesTitle = "Functionalities",
  brandingTitle = "Branding",
  brandingPortraits,
  toImproveTitle = "To improve",
  meta,
  hideMeta,
  designSubtitles,
  hideBriefing = false,
  hideReflections = false,
  reflections,
  extraProjects,
  designIntro,
  hideDesignTitle,
  hideBriefingTitle,
}: {
  name: string;
  heroVideo?: HeroVideo;
  // Still image for the hero, shown whole on a white background. contained centres it at a capped height on the bg colour.
  heroImage?: { src: string; alt: string; transparent?: boolean; bg?: string; contained?: boolean };
  // Small cover under the title, the same size as the covers of the extra projects.
  cover?: { src: string; alt: string };
  showPhones?: boolean;
  methods?: MethodsBlock;
  // Replaces the Insights heading and adds its images in two columns.
  insights?: MethodsBlock;
  // Extra block after Insights: heading and images in two columns.
  digitalAssets?: MethodsBlock;
  // Intro paragraph next to the project title.
  intro?: string;
  // Full-width images that replace the Branding placeholders.
  branding?: { src: string; alt: string; width?: string }[];
  // Images shown under the Functionalities bullets.
  functionalitiesImages?: { src: string; alt: string; width?: string }[];
  // Real body copy for the functionalities block; replaces the placeholder bullets.
  functionalitiesText?: string;
  // Paragraph under the Branding heading.
  brandingText?: string;
  // Text that replaces the "Objectives and team" placeholder block under Briefing.
  briefing?: string;
  // false removes the Functionalities heading and its list.
  showFunctionalities?: boolean;
  // true moves the DESIGN heading up, before the Page layout (methods) block.
  designFirst?: boolean;
  // true drops the Briefing and Branding image placeholders.
  hidePlaceholders?: boolean;
  // false removes the Insights heading and its text.
  showInsights?: boolean;
  // Hides the "Objectives and team" heading and its bullets, keeping the paragraph.
  hideObjectives?: boolean;
  // Heading text for the Functionalities and Branding blocks.
  functionalitiesTitle?: string;
  brandingTitle?: string;
  // Images shown as circles on white under the Branding heading.
  brandingPortraits?: { src: string; alt: string }[];
  // Heading above the Final Reflections list; an empty string removes it.
  toImproveTitle?: string;
  // Values for the details row, keyed by label (Industry, Project type...).
  meta?: Record<string, string>;
  hideMeta?: boolean;
  // Replaces the Functionalities and Branding blocks with one heading, paragraph and images (or a placeholder) each.
  designSubtitles?: { title: string; text?: string; images?: { src: string; alt: string }[] }[];
  // true removes the whole Briefing or Final Reflections section.
  hideBriefing?: boolean;
  hideReflections?: boolean;
  // Real Final Reflections paragraphs; replaces the placeholder bullets.
  reflections?: string[];
  // Body copy straight after the DESIGN heading.
  designIntro?: string;
  hideDesignTitle?: boolean;
  // true removes only the BRIEFING heading, keeping the section below it.
  hideBriefingTitle?: boolean;
  // More projects after the main one, each under a horizontal line.
  extraProjects?: { name: string; intro?: string; subtitle: string; text?: string; image?: { src: string; alt: string }; rowImages?: { src: string; alt: string }[]; cover?: { src: string; alt: string }; hideDesignTitle?: boolean; sameHeightRow?: { src: string; alt: string; width: number; height: number }[]; gridImages?: { src: string; alt: string }[] }[];
}) {
  return (
    <div className="min-h-screen bg-[#2d2327] font-['Inter:Regular'] text-[17px] leading-[1.45] text-[#dde3de] md:text-[24px] md:leading-[1.3]">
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

        <main className="flex flex-col gap-14 px-4 pb-16 pt-4 md:gap-20 md:pb-[60px] md:px-[14px] md:pt-[14px]">
          {/* Hero. The negative bottom margin makes the gap to the details line match the gap to the header line. */}
          <div className="-mb-10 md:-mb-[66px]">
          {heroVideo ? (
            <div
              className="flex aspect-video w-full items-center justify-center overflow-hidden rounded md:aspect-auto md:h-[634px]"
              style={{ backgroundColor: heroVideo.background }}
            >
              {/* Slightly enlarged so the thin dark lines at the video's top and bottom edges are cropped off. */}
              <video
                aria-label={heroVideo.label}
                autoPlay
                className="size-full scale-[1.016] object-contain"
                loop
                muted
                playsInline
                src={heroVideo.src}
              />
            </div>
          ) : heroImage ? (
            <div className={`w-full overflow-hidden rounded ${heroImage.transparent || heroImage.bg ? "" : "bg-white"}`} style={heroImage.bg ? { backgroundColor: heroImage.bg } : undefined}>
              <img alt={heroImage.alt} className={heroImage.contained ? "mx-auto block h-auto max-h-[634px] w-auto max-w-full" : "block w-full"} src={heroImage.src} />
            </div>
          ) : (
            <Placeholder className="aspect-[4/3] w-full md:aspect-auto md:h-[634px]" />
          )}
          </div>

          {/* Overview */}
          <section className="flex flex-col gap-6 md:gap-10">
            {hideMeta ? <hr className="border-0 border-t border-[#dde3de]" /> : (<dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#dde3de] py-4 text-[15px] md:flex md:justify-between md:text-[24px]">
              {metaLabels.map((label) => (
                <div key={label}>
                  <dt className="text-[#dde3de]/60">{label}</dt>
                  <dd className="whitespace-pre-line font-[Arial,sans-serif] font-bold">{meta?.[label] ?? "Lorem ipsum"}</dd>
                </div>
              ))}
            </dl>)}
            <div className="flex flex-col gap-6 md:flex-row md:justify-between">
              <h1 className={`${jaro} text-[56px] uppercase leading-[0.9] text-[#dde3de] md:text-[96px]`}>{name}</h1>
              <p className="text-[19px] leading-[1.4] md:max-w-[620px] md:text-[24px]">{intro ?? LOREM_LONG}</p>
            </div>
            {cover ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                <div className="aspect-[1278/780]">
                  <img alt={cover.alt} className="block h-full w-auto max-w-none rounded" loading="lazy" src={cover.src} />
                </div>
              </div>
            ) : null}
          </section>

          {/* Research */}
          {hideBriefing ? null : (
          <section className="flex flex-col gap-10">
            {hideBriefingTitle ? null : <SectionTitle>BRIEFING</SectionTitle>}

            {/* An empty briefing ("") shows no text at all. */}
            {briefing === "" ? null : briefing ? (
              <p className="md:max-w-[700px]">{briefing}</p>
            ) : hideObjectives ? (
              <p className="md:max-w-[700px]">{LOREM_LONG}</p>
            ) : (
              <div className="flex flex-col gap-4">
                <Subtitle>Objectives and team</Subtitle>
                <div className="grid gap-6 md:grid-cols-2 md:gap-16">
                  <div className="flex flex-col gap-4">
                    <Bullets items={loremList(5)} ordered />
                    <p>{LOREM_LONG}</p>
                  </div>
                  {hidePlaceholders ? null : (
                    <div className="flex gap-3">
                      {[0, 1, 2].map((index) => (
                        <Placeholder className="size-[72px] md:size-[100px]" key={index} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {designFirst ? (
              <div className="mt-4 md:mt-10">
                <SectionTitle>DESIGN</SectionTitle>
              </div>
            ) : null}

            {/* An empty methods title hides the heading and its text, leaving only the images. */}
            {methods?.title === "" ? null : (
            <div className="flex flex-col gap-4">
              <Subtitle>{methods?.title ?? "Methods"}</Subtitle>
              {methods?.text ? (
                <p className="md:max-w-[700px]">{methods.text}</p>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 md:gap-16">
                  <Bullets items={loremList(2)} />
                  <Bullets items={loremList(4).slice(2)} />
                </div>
              )}
            </div>
            )}

            {/* methods with no images shows nothing here (its images moved elsewhere). */}
            {methods && methods.images.length === 0 ? null : methods ? (
              <div className="flex flex-col gap-3 md:gap-4">
                {methods.images.map((image) => (
                  <figure className="flex flex-col gap-2" key={image.src}>
                    <img
                      alt={image.alt}
                      className="mx-auto block w-full rounded"
                      loading="lazy"
                      src={image.src}
                      style={image.width ?? methods.imageWidth ? { width: image.width ?? methods.imageWidth, maxWidth: "100%" } : undefined}
                    />
                    {image.caption ? (
                      <figcaption className="text-center text-[15px] leading-[1.4] md:text-[18px]">{image.caption}</figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-3 md:gap-4">
                {[0, 1, 2].map((index) => (
                  <Placeholder className="aspect-[16/9] w-full" key={index} />
                ))}
                <div className="grid gap-3 md:grid-cols-2 md:gap-4">
                  <Placeholder className="aspect-[4/3] w-full" />
                  <Placeholder className="aspect-[4/3] w-full" />
                </div>
              </div>
            )}

            {showInsights ? (
            <div className="flex flex-col gap-4">
              <Subtitle>{insights?.title ?? "Insights"}</Subtitle>
              {insights?.text ? (
                <p className="md:max-w-[700px]">{insights.text}</p>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 md:gap-16">
                  <Bullets items={loremList(5)} />
                  <p className="font-['Inter:Medium'] font-medium">{LOREM}</p>
                </div>
              )}
              {insights ? <ImagePair images={insights.images} /> : null}
            </div>
            ) : null}

            {digitalAssets ? (
              <div className="flex flex-col gap-4">
                <Subtitle>{digitalAssets.title}</Subtitle>
                {digitalAssets.text ? <p className="md:max-w-[700px]">{digitalAssets.text}</p> : null}
                <ImagePair images={digitalAssets.images} />
              </div>
            ) : null}

            {showPhones ? (
              <Placeholder className="mx-auto aspect-[346/717] w-[72%] rounded-[44px] md:w-[346px] md:rounded-[60px]" kind="video" />
            ) : null}
          </section>
          )}

          {/* Design */}
          <section className="flex flex-col gap-10">
            {designFirst || hideDesignTitle ? null : <SectionTitle>DESIGN</SectionTitle>}
            {designIntro ? <p className="md:max-w-[700px]">{designIntro}</p> : null}

            {designSubtitles ? (
              designSubtitles.map(({ title, text, images }) => (
                <div className="flex flex-col gap-4" key={title || "design-subtitle"}>
                  {title ? <Subtitle>{title}</Subtitle> : null}
                  {text === "" ? null : <p className="md:max-w-[700px]">{text ?? LOREM}</p>}
                  {images ? (
                    images.map((image) => <img alt={image.alt} className="block w-full rounded" key={image.src} loading="lazy" src={image.src} />)
                  ) : hidePlaceholders ? null : (
                    <Placeholder className="aspect-[4/3] w-full" />
                  )}
                </div>
              ))
            ) : null}

            {!designSubtitles && showFunctionalities ? (
              <div className="flex flex-col gap-4">
                {/* An empty title hides the heading. */}
                {functionalitiesTitle ? <Subtitle>{functionalitiesTitle}</Subtitle> : null}
                {functionalitiesText ? (
                  <p className="md:max-w-[700px]">{functionalitiesText}</p>
                ) : (
                  <div className="grid gap-6 md:grid-cols-2 md:gap-16">
                    <Bullets items={loremList(5)} />
                    {showPhones ? (
                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                        <Placeholder className="aspect-[9/19] w-full rounded-[20px]" />
                        <Placeholder className="aspect-[9/19] w-full rounded-[20px]" />
                      </div>
                    ) : null}
                  </div>
                )}
                {showPhones ? (
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
                    {[0, 1, 2, 3, 4].map((index) => (
                      <Placeholder className="aspect-[1/2] w-full rounded-[16px]" key={index} />
                    ))}
                  </div>
                ) : null}
                {functionalitiesImages ? (
                  <div className="flex flex-col gap-3 md:gap-4">
                    {functionalitiesImages.map((image) => (
                      <img alt={image.alt} className="mx-auto block w-full rounded" key={image.src} loading="lazy" src={image.src} style={image.width ? { width: image.width, maxWidth: "100%" } : undefined} />
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}

            {showPhones ? (
              <Placeholder className="mx-auto aspect-[346/717] w-[72%] rounded-[44px] md:w-[346px] md:rounded-[60px]" kind="video" />
            ) : null}

            {designSubtitles ? null : (
            <div className="flex flex-col gap-4">
              <Subtitle>{brandingTitle}</Subtitle>
              {/* An empty brandingText ("") shows no text. */}
              {brandingText === "" ? null : <p className="md:max-w-[700px]">{brandingText ?? LOREM}</p>}
              {brandingPortraits ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
                  {brandingPortraits.map((image) => (
                    <div className="aspect-square overflow-hidden rounded-full bg-white" key={image.src}>
                      <img alt={image.alt} className="size-full object-cover" loading="lazy" src={image.src} />
                    </div>
                  ))}
                </div>
              ) : null}
              {branding ? (
                <div className="flex flex-col gap-3 md:gap-4">
                  {branding.map((image) => (
                    <img alt={image.alt} className="mx-auto block w-full rounded" key={image.src} loading="lazy" src={image.src} style={image.width ? { width: image.width, maxWidth: "100%" } : undefined} />
                  ))}
                </div>
              ) : hidePlaceholders ? null : (
                <div className="grid gap-3 md:grid-cols-3 md:gap-4">
                  {[
                    ["Tipografía", "aspect-[4/3]"],
                    ["Ilustración", "aspect-[4/3]"],
                    ["Colores", "aspect-[4/3]"],
                  ].map(([label, ratio]) => (
                    <div className="flex flex-col gap-2" key={label}>
                      <p className="font-['Sofia_Sans_Extra_Condensed:Medium'] text-[28px] uppercase leading-[1] md:text-[40px]">
                        {label}
                      </p>
                      <Placeholder className={`${ratio} w-full`} />
                    </div>
                  ))}
                </div>
              )}
            </div>
            )}
          </section>

          {/* Outcomes */}
          {hideReflections ? null : (
          <section className="flex flex-col gap-10">
            <SectionTitle>FINAL REFLECTIONS</SectionTitle>
            {reflections ? (
              <div className="flex flex-col gap-4 md:max-w-[700px]">
                {reflections.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {toImproveTitle ? <Subtitle>{toImproveTitle}</Subtitle> : null}
                <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
                  <Bullets items={loremList(8)} />
                  {showPhones ? (
                    <div className="grid grid-cols-3 gap-3 md:gap-6">
                      {[0, 1, 2].map((index) => (
                        <Placeholder className="aspect-[256/564] w-full rounded-[24px] md:rounded-[40px]" key={index} />
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </section>
          )}

          {extraProjects?.map((project, index) => (
            <Fragment key={index}>
              <section className="flex flex-col gap-6 md:gap-10">
                <hr className="border-0 border-t border-[#dde3de]" />
                <div className="flex flex-col gap-6 md:flex-row md:justify-between">
                  <h2 className={`${jaro} text-[56px] uppercase leading-[0.9] text-[#dde3de] whitespace-pre-line md:text-[96px]`}>{project.name}</h2>
                  <p className="text-[19px] leading-[1.4] md:max-w-[620px] md:text-[24px]">{project.intro ?? LOREM_LONG}</p>
                </div>
                {project.cover ? (
                  // Same grid as the row of images, so the cover is exactly as tall as them.
                  <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                    <div className="aspect-[1278/780]">
                      <img alt={project.cover.alt} className="block h-full w-auto max-w-none rounded" loading="lazy" src={project.cover.src} />
                    </div>
                  </div>
                ) : null}
              </section>
              <section className="flex flex-col gap-10">
                {project.hideDesignTitle ? null : <SectionTitle>DESIGN</SectionTitle>}
                <div className="flex flex-col gap-4">
                  {/* An empty subtitle or text ("") hides it. */}
                  {project.subtitle ? <Subtitle>{project.subtitle}</Subtitle> : null}
                  {project.text === "" ? null : <p className="md:max-w-[700px]">{project.text ?? LOREM}</p>}
                  {project.image && project.rowImages ? <SwapSpread images={[project.image, ...project.rowImages]} /> : null}
                  {project.image && !project.rowImages ? <img alt={project.image.alt} className="block w-full rounded" loading="lazy" src={project.image.src} /> : null}
                  {project.sameHeightRow ? (
                    // Images of different shapes side by side, all the same height.
                    <div className="flex gap-3 md:gap-4">
                      {project.sameHeightRow.map((image) => (
                        <img alt={image.alt} className="block h-auto min-w-0 rounded" key={image.src} loading="lazy" src={image.src} style={{ flex: `${image.width / image.height} 1 0%`, aspectRatio: `${image.width} / ${image.height}` }} />
                      ))}
                    </div>
                  ) : null}
                  {project.gridImages ? (
                    // Spreads two per row on desktop, one per row on phone.
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                      {project.gridImages.map((image) => (
                        <img alt={image.alt} className="block w-full rounded" key={image.src} loading="lazy" src={image.src} />
                      ))}
                    </div>
                  ) : null}
                  {project.rowImages && !project.image ? (
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                      {project.rowImages.map((image) => (
                        <img alt={image.alt} className="block w-full rounded" key={image.src} loading="lazy" src={image.src} />
                      ))}
                    </div>
                  ) : null}
                </div>
              </section>
            </Fragment>
          ))}
        </main>

      </div>
      <SiteFooter />
    </div>
  );
}
