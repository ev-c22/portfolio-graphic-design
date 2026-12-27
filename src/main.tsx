import React from "react";
import ReactDOM from "react-dom/client";
import AboutPage from "./AboutPage";
import App from "./App";
import CaseStudySchoolJam from "./CaseStudySchoolJam";
import CaseStudyTemplate from "./CaseStudyTemplate";
import CaseStudyPinpoint from "./CaseStudyPinpoint";
import CaseStudyMojuba from "./CaseStudyMojuba";
import { MoonriderPage } from "./CaseStudyMoonriderMobile";
import PlayPage from "./PlayPage";
import "./index.css";

// Minimal routing: each case study has its own path, everything else is the home page.
// vercel.json rewrites every path to index.html so these URLs load directly.
const routes: Record<string, () => React.JSX.Element> = {
  "/about": () => <AboutPage />,
  "/play": () => <PlayPage />,
  "/apprenticeships": () => <MoonriderPage />,
  "/school-jam": () => <CaseStudySchoolJam />,
  "/functional-skills": () => (
    <CaseStudyTemplate
      showPhones={false}
      showFunctionalities={false}
      designFirst
      meta={{
        Industry: "Education",
        "Project type": "Editorial",
        Role: "Graphic Designer",
        Organisation: "Pearson",
        Location: "London",
      }}
      briefing="I was briefed to create the look and feel for a new series of resources for teachers and students, for both print and digital use."
      reflections={[
        "This project explores the importance of functional skills and their application in everyday life, education and professional environments. By connecting theoretical knowledge with practical situations, it highlights the relevance of communication, problem-solving, mathematical reasoning and digital competence.",
        "Within the context of graphic design, these skills are particularly valuable, as design goes beyond aesthetics. It involves understanding information, communicating ideas effectively, responding to specific needs and developing practical solutions. Effective design is not only about visual expression, but also about purpose, accessibility and the ability to respond to real-world challenges.",
      ]}
      brandingText="Style guidelines were created so external suppliers could fill in the final content confidently."
      branding={[
        { src: "/assets/functional-skills/style-guide-1.webp", alt: "Functional Skills style guide: fonts, paragraph styles, tables, boxes and sticky notes" },
        { src: "/assets/functional-skills/style-guide-2.webp", alt: "Functional Skills style guide: circle text, rate yourself, progress icons, other icons and colours" },
      ]}
      intro="Functional Skills are a series of learning resources aimed at adults who were not able to get adequate Maths and English skills during their school years."
      methods={{
        title: "Page layout",
        text: "A key requirement was to present the information in manageable sections and to include graphic elements that would help prevent student frustration.",
        images: [
          { src: "/assets/functional-skills/layout-maths.webp", alt: "Functional Skills Maths Level 1 worksheet on calculating squares, two pages" },
          { src: "/assets/functional-skills/layout-english.webp", alt: "Functional Skills English Level 1 worksheet on use of tenses, two pages" },
        ],
      }}
      insights={{
        title: "Covers",
        text: "Two subjects (English and Maths), 2 levels and 2 types of resources (Specifications and Sample Assessment Materials) to start with. I designed the look and feel and several templates, but the illustrations with the head were supplied by an external illustrator.",
        images: [
          { src: "/assets/functional-skills/cover-maths.webp", alt: "Functional Skills Mathematics Entry Level 1 cover" },
          { src: "/assets/functional-skills/cover-english.webp", alt: "Functional Skills English Level 1 and Level 2 specification cover" },
        ],
      }}
      digitalAssets={{
        title: "Digital Assets",
        text: "Assets for the digital platform where users can access more resources.",
        images: [
          { src: "/assets/functional-skills/icon-english.webp", alt: "Functional Skills English app icon" },
          { src: "/assets/functional-skills/icon-maths.webp", alt: "Functional Skills Mathematics app icon" },
        ],
      }}
      heroVideo={{
        src: "/assets/functional-skills/hero.mp4",
        background: "#d8ede6",
        label: "Pearson Edexcel Functional Skills title animation",
      }}
      name="Functional Skills"
    />
  ),
  "/pinpoint": () => <CaseStudyPinpoint />,
  "/mojuba": () => <CaseStudyMojuba />,
  "/dialogue": () => (
    <CaseStudyTemplate
      brandingPortraits={[
        { src: "/assets/dialogue/portrait-1.jpg", alt: "Pencil portrait of a woman with long hair and an orange jacket" },
        { src: "/assets/dialogue/portrait-2.jpg", alt: "Pencil portrait of a woman with a blue jacket" },
        { src: "/assets/dialogue/portrait-3.jpg", alt: "Pencil portrait of a woman with a purple jacket" },
        { src: "/assets/dialogue/portrait-4.jpg", alt: "Pencil portrait of a man with a blue suit" },
      ]}
      brandingText="I did hand-drawn portraits of the magazine collaborators and edited them with Photoshop."
      brandingTitle="Illustration"
      briefing="Template update and quarterly layout of Dialogue, the magazine for members of The English-Speaking Union education charity."
      functionalitiesTitle=""
      functionalitiesText="The project explores how editorial design can translate the organisation's values into a cohesive, engaging and accessible visual experience. I would do the layout, design ads, source images, art direct photography, illustrate, retouch pictures and prepare files for printing."
      functionalitiesImages={[
        { src: "/assets/dialogue/spread-welcome.jpg", alt: "Dialogue spread: Welcome, from the Director-General", width: "75%" },
        { src: "/assets/dialogue/spread-branches.jpg", alt: "Dialogue spread: Our Branches tree and Branch News", width: "75%" },
        { src: "/assets/dialogue/spread-people.jpg", alt: "Dialogue spread: People, career profile interview", width: "75%" },
      ]}
      reflections={[
        "Dialogue was very well received by the members of the organisation, who consistently provided valuable feedback that contributed to the evolution of the magazine across its different issues.",
        "For me, the project involved developing a clear and accessible design workflow that could be easily understood by all the officers involved in the editorial process. It also provided the opportunity to art direct photography, explore variations within the established editorial template to accommodate different types of content, and maintain visual consistency without compromising creative flexibility.",
        "Particular attention was given to typesetting, readability and the technical preparation of files for print, ensuring a high-quality final publication.",
      ]}
      intro="Dialogue is the magazine of the English-Speaking Union (ESU), a charitable organisation that empowers young people through communication. Featuring educational news, alumni stories, topical debates and cultural recommendations, the publication brings together a diverse range of perspectives."
      hidePlaceholders
      heroImage={{ src: "/assets/dialogue/hero.jpg", alt: "Dialogue magazine mock-up: the cover next to an open spread" }}
      meta={{
        Industry: "NGOs",
        "Project type": "Editorial",
        Role: "Graphic Designer & Illustrator",
        Organisation: "The ESU",
        Location: "London",
      }}
      methods={{ title: "", images: [] }}
      name="Dialogue"
      showInsights={false}
      toImproveTitle=""
      showPhones={false}
    />
  ),
  "/various-editorial": () => (
    <CaseStudyTemplate
      hideDesignTitle
      designSubtitles={[
        {
          title: "",
          text: "",
          images: [
            { src: "/assets/high-life/eight-reasons-spread.jpg", alt: "High Life magazine open at the 8 reasons to love High Life Shop spread" },
          ],
        },
      ]}
      hideBriefing
      hideMeta
      hideReflections
      heroImage={{ src: "/assets/high-life/hero-cover-tight.jpg", alt: "Two issues of High Life Shop, the British Airways in-flight catalogue", bg: "#dde3de", contained: true }}
      meta={{
        // \n starts a new line in the overview details.
        Industry: "Retail\nPublishing\nCulture",
        "Project type": "Catalogue\nBrochure\nBooks",
        Role: "Graphic Designer\nIllustrator",
        Organisation: "Cedar / British Airways",
        Location: "London\nLas Palmas",
      }}
      intro="Layout, retouching and illustration for the British Airways in-flight magazine/catalogue through Cedar communications agency"
      methods={{ title: "", images: [] }}
      name="High Life Shop"
      // Copies of the title, intro, Design and Layout blocks, to be replaced with other projects.
      extraProjects={[
        {
          name: "Tesco Toys",
          intro: "Layout, retouching and illustration for the British Airways in-flight magazine/catalogue through Cedar communications agency",
          subtitle: "",
          text: "",
          cover: { src: "/assets/tesco-toys/cover.jpg", alt: "Tesco The Magic of Toys catalogue cover" },
          hideDesignTitle: true,
          image: { src: "/assets/tesco-toys/peppa-spread.jpg", alt: "Tesco toy catalogue open at a Peppa Pig and pre-school spread" },
          rowImages: [
            { src: "/assets/tesco-toys/spread-1.jpg", alt: "Tesco toy catalogue stationery spread with a how to draw a reindeer activity" },
            { src: "/assets/tesco-toys/spread-2.jpg", alt: "Tesco toy catalogue action toys spread with Grossery Gang, Yo-kai Watch and Pokémon" },
            { src: "/assets/tesco-toys/spread-3.jpg", alt: "Tesco toy catalogue collectables spread with Shopkins and Disney Tsum Tsum" },
            { src: "/assets/tesco-toys/spread-4.jpg", alt: "Tesco toy catalogue Sylvanian Families spread with a penguin pine cone craft" },
          ],
        },
        {
          name: "Tributo aos Mestres",
          intro: "Layout, retouching and illustration for the British Airways in-flight magazine/catalogue through Cedar communications agency",
          subtitle: "",
          text: "",
          hideDesignTitle: true,
          image: { src: "/assets/tributo-aos-mestres/book-spread.jpg", alt: "Tributo aos Mestres book open at the Mestre Gato Preto chapter, with a coloured pencil portrait" },
          sameHeightRow: [
            { src: "/assets/tributo-aos-mestres/cover-tight.webp", alt: "Tributo aos Mestres art book cover with five portraits of capoeira mestres", width: 1253, height: 1834 },
            { src: "/assets/tributo-aos-mestres/portrait-gato-preto.webp", alt: "Coloured pencil portrait of Mestre Gato Preto playing the berimbau", width: 1414, height: 2000 },
            { src: "/assets/tributo-aos-mestres/portrait-2.webp", alt: "Coloured pencil portrait of a smiling man in purple and ochre tones", width: 1396, height: 2000 },
          ],
        },
        {
          name: "The Island of Volcanoes",
          intro: "Layout, retouching and illustration for the British Airways in-flight magazine/catalogue through Cedar communications agency",
          subtitle: "",
          text: "",
          hideDesignTitle: true,
          image: { src: "/assets/lanzarote/cover.jpg", alt: "The Island of Volcanoes, a guide to Lanzarote geology and landscape, book cover" },
          gridImages: [
            { src: "/assets/lanzarote/spread-2.jpg", alt: "Spread with a diagram of the Earth's structure under the Canary Islands and a geological timeline" },
            { src: "/assets/lanzarote/spread-3.jpg", alt: "Cimientos chapter opener with a night photo of the 2021 La Palma eruption" },
            { src: "/assets/lanzarote/spread-4.jpg", alt: "Full-bleed spread of the Papagayo coastline" },
            { src: "/assets/lanzarote/spread-5.jpg", alt: "Geositios and Caliche spread with a grey information panel and rock photos" },
            { src: "/assets/lanzarote/spread-6.jpg", alt: "Volcán de Famara spread with photos of Valle de Temisa and Barranco de Teneguime" },
            { src: "/assets/lanzarote/spread-8.jpg", alt: "Viewpoints spread with a panorama of Haría and the Volcán de La Corona" },
          ],
        },
      ]}
      showPhones={false}
      showInsights={false}
    />
  ),
  "/mantra-lingua": () => (
    <CaseStudyTemplate
      branding={[{ src: "/assets/mantra-lingua/website-imac.png", alt: "Mantra Lingua website Search By Age Groups page on an iMac", width: "75%" }]}
      brandingTitle="Web interface"
      functionalitiesImages={[{ src: "/assets/mantra-lingua/ebook-ipad.png", alt: "Mantra Lingua e-book open on an iPad", width: "75%" }, { src: "/assets/mantra-lingua/ebook-ipad-2-hd.webp", alt: "Bilingual German and English e-book about Sly the fox, open on an iPad", width: "75%" }, { src: "/assets/mantra-lingua/ebook-ipad-3-hd.webp", alt: "Bilingual Japanese and English e-book open on an iPad", width: "75%" }]}
      functionalitiesTitle="E-books"
      functionalitiesText="A selection of page layouts designed for an ever-expanding library of bilingual picture books, pairing English with a diverse range of languages."
      brandingText="Web layout proposal and digital assets for the company's website."
      hideDesignTitle
      hideReflections
      hidePlaceholders
      heroImage={{ src: "/assets/mantra-lingua/hero-kitaboo.png", alt: "High-Frequency Words audio books in the Kitaboo app on an iPad", bg: "#62466B" }}
      hideObjectives
      hideBriefingTitle
      briefing=""
      meta={{
        Industry: "Publishing",
        "Project type": "Various",
        Role: "Graphic Designer",
        Organisation: "Mantra Lingua",
        Location: "London",
      }}
      methods={{
        title: "",
        images: [
          { src: "/assets/mantra-lingua/ebooklub.jpg", alt: "Mantra Lingua e-booklub banner", width: "725px", caption: "Logo for an e-book web library." },
        ],
      }}
      name="Mantra Lingua"
      intro="Mantra Lingua is a London-based publishing house specialising in bilingual educational books for children. My role focused primarily on eBook layout design and the creation of artwork for interactive digital learning activities. My responsibilities also included designing marketing collateral, product packaging, promotional artwork, event materials and a range of digital assets for the web."
      showPhones={false}
      showInsights={false}
      toImproveTitle=""
    />
  ),
  "/other": () => <CaseStudyTemplate name="Other" />,
};

const path = window.location.pathname.replace(/\/+$/, "");
// Old address of Various Editorial, kept so existing links still work.
routes["/high-life-magazine"] = routes["/various-editorial"];

const Page = routes[path] ?? App;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>,
);
