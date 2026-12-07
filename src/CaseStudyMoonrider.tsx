import { useEffect, useRef, useState } from "react";
import SiteFooter from "./SiteFooter";

// App screen recordings (1280x720, phone centred on black), cropped to the phone.
export const videoOnboarding = "/assets/moonrider/onboarding.mp4";
export const videoAppNavigation = "/assets/moonrider/app-navigation.mp4";

// Muted looping video that only plays while on screen, to save data.
// With reduced motion it stays paused and shows controls instead.
export function PhoneVideo({
  src,
  label,
  className,
  poster,
}: {
  src: string;
  label: string;
  className?: string;
  poster?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <video
      aria-label={label}
      className={`bg-black object-cover ${className ?? ""}`}
      controls={reduceMotion}
      loop
      muted
      playsInline
      poster={poster}
      preload="metadata"
      ref={ref}
      src={src}
    />
  );
}

// A section of one recording, in seconds, shown as its own phone.
export type VideoClip = { start: number; end: number; caption: string; label: string };

// The onboarding recording split into its three parts (the glitchy tail after 43s is left out).
// Ends sit ~0.4s before each scene change because timeupdate only fires about every 0.25s.
export const onboardingClips: VideoClip[] = [
  { start: 0, end: 11.3, caption: "Onboarding", label: "Moonrider onboarding screens" },
  { start: 11.8, end: 25.3, caption: "Feed and search", label: "Moonrider home feed and search" },
  {
    start: 26,
    end: 43,
    caption: "Details",
    label: "Moonrider venue details and accessibility information",
  },
];

// Phones side by side, each playing one clip of the same video. They take turns: when one
// clip ends it rewinds to its first frame and the next one starts, looping back to the first.
// Plays only while on screen; with reduced motion every phone stays on its first frame.
export function PhoneVideoSequence({
  src,
  clips,
  className,
  figureClassName,
  videoClassName,
  captionClassName,
}: {
  src: string;
  clips: VideoClip[];
  className?: string;
  figureClassName?: string;
  videoClassName?: string;
  captionClassName?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRefs.current[active];
    if (!video || reduceMotion) return;
    if (!inView) {
      video.pause();
      return;
    }
    const { start, end } = clips[active];
    if (video.currentTime < start || video.currentTime >= end) video.currentTime = start;
    video.play().catch(() => {});
  }, [active, inView, reduceMotion, clips]);

  const handleTimeUpdate = (index: number) => {
    const video = videoRefs.current[index];
    if (!video || index !== active || video.currentTime < clips[index].end) return;
    video.pause();
    video.currentTime = clips[index].start;
    setActive((index + 1) % clips.length);
  };

  return (
    <div className={className} ref={wrapRef}>
      {clips.map((clip, index) => (
        <figure className={`flex flex-col items-center ${figureClassName ?? ""}`} key={clip.caption}>
          <video
            aria-label={clip.label}
            className={`bg-black object-cover ${videoClassName ?? ""}`}
            muted
            onLoadedMetadata={(event) => {
              event.currentTarget.currentTime = clip.start;
            }}
            onTimeUpdate={() => handleTimeUpdate(index)}
            playsInline
            preload="metadata"
            ref={(element) => {
              videoRefs.current[index] = element;
            }}
            src={`${src}#t=${clip.start}`}
          />
          <figcaption className={captionClassName}>{clip.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// Purple/grey gradient behind the hero, shared with the mobile version.
export const heroBackground =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1412 634' preserveAspectRatio='none'><g transform='matrix(-5.825 -23.85 66.808 -16.317 706.25 312)'><foreignObject x='-368.15' y='-368.15' width='736.3' height='736.3'><div xmlns='http://www.w3.org/1999/xhtml' style='background-image: conic-gradient(from 90deg, rgb(0, 0, 0) -50%, rgb(6, 6, 6) -46.845%, rgb(13, 13, 13) -43.69%, rgb(26, 26, 26) -37.38%, rgb(51, 51, 51) -24.76%, rgb(77, 77, 77) -12.139%, rgb(102, 102, 102) 0.48077%, rgb(105, 77, 126) 6.3702%, rgb(108, 51, 149) 12.26%, rgb(111, 26, 173) 18.149%, rgb(113, 13, 184) 21.094%, rgb(114, 0, 196) 24.038%, rgb(86, 0, 147) 30.529%, rgb(57, 0, 98) 37.019%, rgb(43, 0, 74) 40.264%, rgb(29, 0, 49) 43.51%, rgb(14, 0, 25) 46.755%, rgb(7, 0, 12) 48.377%, rgb(0, 0, 0) 50%, rgb(6, 6, 6) 53.155%, rgb(13, 13, 13) 56.31%, rgb(26, 26, 26) 62.62%, rgb(51, 51, 51) 75.24%, rgb(77, 77, 77) 87.861%, rgb(102, 102, 102) 100.48%); opacity:0.800000011920929; height: 100%; width: 100%;'></div></foreignObject></g></svg>\")";

const assetPathPrefix = "/assets/moonrider";
const imgGroup = `${assetPathPrefix}/cc2d9.svg`;
const imgScreenRecording20230911At1316581 = `${assetPathPrefix}/12f74.png`;
const imgScreenRecording20230911At1316582 = `${assetPathPrefix}/32e3f.png`;
const imgScreenRecording20230911At1316583 = `${assetPathPrefix}/d64c7.png`;
const imgScreenRecording20230911At1316584 = `${assetPathPrefix}/6ee1d.png`;
const imgIPhone14Pro = `${assetPathPrefix}/18349.png`;
const imgImage17 = `${assetPathPrefix}/c0374.png`;
const imgImage10 = `${assetPathPrefix}/aaa9b.png`;
const imgImage59 = `${assetPathPrefix}/77c3d.png`;
const imgBenchmark1 = `${assetPathPrefix}/7dc09.png`;
const imgMemoriaIntro1 = `${assetPathPrefix}/a9532.png`;
const imgFrame1000003582 = `${assetPathPrefix}/fe872.png`;
const imgFrame1000003583 = `${assetPathPrefix}/abeda.png`;
const imgMemoriaIntro2 = `${assetPathPrefix}/8756c.png`;
const imgUserJourneyYMapaDeEmpatia1 = `${assetPathPrefix}/ca2e4.png`;
const imgSkylineCopia2 = `${assetPathPrefix}/15bee.png`;
const imgHomeAssna = `${assetPathPrefix}/6fc2f.png`;
const imgParrilla1 = `${assetPathPrefix}/cbb74.png`;
const imgAccesibilidad6 = `${assetPathPrefix}/5b59d.png`;
const imgImage58 = `${assetPathPrefix}/1e55a.png`;
const imgFront = `${assetPathPrefix}/0d7ae.png`;
const imgDesign1 = `${assetPathPrefix}/780f9.png`;
const imgDesign3 = `${assetPathPrefix}/d1c72.png`;
const imgDesign4 = `${assetPathPrefix}/f4b20.png`;
const imgLine2 = `${assetPathPrefix}/695f4.svg`;
const imgFrame293 = `${assetPathPrefix}/1576d.svg`;
const imgGroup1000003430 = `${assetPathPrefix}/d0d80.svg`;
const imgGroup235 = `${assetPathPrefix}/edea2.svg`;
const imgMerci = `${assetPathPrefix}/83016.svg`;
const imgEllipse1378 = `${assetPathPrefix}/704c9.svg`;
const imgEllipse1379 = `${assetPathPrefix}/9f50e.svg`;
const imgEllipse1381 = `${assetPathPrefix}/d5b7e.svg`;
const imgEllipse1380 = `${assetPathPrefix}/b10c0.svg`;
const imgEllipse1382 = `${assetPathPrefix}/e7569.svg`;
const imgEllipse1383 = `${assetPathPrefix}/ac6c8.svg`;
const imgEllipse1384 = `${assetPathPrefix}/a6a21.svg`;
const imgIconHome = `${assetPathPrefix}/24b83.svg`;
const imgIconHome1 = `${assetPathPrefix}/0fa78.svg`;
const imgIconHome2 = `${assetPathPrefix}/7489c.svg`;
const imgIconHome3 = `${assetPathPrefix}/d0501.svg`;
const imgIconHome4 = `${assetPathPrefix}/97cd8.svg`;
const imgIconHome5 = `${assetPathPrefix}/dc0cc.svg`;
const imgAccessibleForward = `${assetPathPrefix}/454d1.svg`;
const imgDesign = `${assetPathPrefix}/f6707.svg`;
const imgDesign2 = `${assetPathPrefix}/2fd7b.svg`;

function Awesome({ className }: { className?: string }) {
  return (
    <div
      className={className || "h-[121.061px] relative w-[120px]"}
      data-node-id="1:19"
      data-name="awesome"
    >
      <div
        className="absolute inset-[-19%_-14.17%_-9.07%_-14.17%]"
        data-node-id="1:20"
        data-name="Group"
      >
        <div className="absolute inset-[-0.32%_-0.32%_-0.32%_0]">
          <img alt="" className="block max-w-none size-full" src={imgGroup} />
        </div>
      </div>
    </div>
  );
}

// Case study page for Moonrider, exported from Figma Make.
export default function CaseStudyMoonrider() {
  // The design is a fixed 1440px layout: scale it down to fit narrower screens.
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".moonrider-page");
    if (!page) return;
    const fit = () => {
      const scale = Math.min(1, document.documentElement.clientWidth / 1440);
      page.style.width = scale < 1 ? "1440px" : "";
      page.style.zoom = scale < 1 ? String(scale) : "";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <>
    <div
      id="top"
      className="moonrider-page bg-[#2d2327] content-stretch flex min-h-screen w-full flex-col items-start relative"
      data-node-id="1:205"
      data-name="Case Study-Moonrider"
    >
      <div
        className="bg-[#2d2327] content-stretch flex w-full max-w-[1440px] mx-auto flex-col items-start relative shrink-0"
        data-node-id="1:206"
        data-name="Container"
      >
        <div
          className="content-stretch flex flex-col h-[66px] items-center relative shrink-0 w-full"
          data-node-id="1:207"
          data-name="Container"
        >
          <div
            className="border-[#dde3de] border-b border-solid content-stretch flex h-[66px] items-center justify-between pb-[14px] pt-[12px] mx-[14px] relative shrink-0 w-[calc(100%-28px)]"
            data-node-id="1:208"
            data-name="Container"
          >
            <a
              href="/"
              aria-label="Eva Caldas, back to home"
              className="[word-break:break-word] flex flex-col font-['Jaro:Regular'] h-[62px] justify-center leading-[0] relative shrink-0 text-[52px] text-[#dde3de] text-center w-[257px]"
              data-node-id="1:209"
              style={{ fontVariationSettings: '"opsz" 6' }}
            >
              <p className="leading-[32px] whitespace-pre-wrap">{`EVA  CALDAS`}</p>
            </a>
            <div
              className="content-stretch flex gap-[6px] h-[40px] items-start relative shrink-0"
              data-node-id="1:210"
              data-name="Container"
            >
              <a href="/" aria-current="page"
                className="bg-[#dde3de] border border-[#dde3de] border-solid content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[4px] shrink-0"
                data-node-id="1:211"
                data-name="Container"
              >
                <div
                  className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[21px] text-[#2d2327] whitespace-nowrap"
                  data-node-id="1:212"
                >
                  <p className="leading-[32px]">Work</p>
                </div>
              </a>
              <a href="/play"
                className="border border-[#dde3de] border-solid content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[4px] shrink-0"
                data-node-id="1:213"
                data-name="Container"
              >
                <div
                  className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#dde3de] text-[21px] whitespace-nowrap"
                  data-node-id="1:214"
                >
                  <p className="leading-[32px]">Play</p>
                </div>
              </a>
              <a href="/about"
                className="border border-[#dde3de] border-solid content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[4px] shrink-0"
                data-node-id="1:215"
                data-name="Container"
              >
                <div
                  className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#dde3de] text-[21px] whitespace-nowrap"
                  data-node-id="1:216"
                >
                  <p className="leading-[32px]">About</p>
                </div>
              </a>
              <a href="#contact"
                className="border border-[#dde3de] border-solid content-stretch flex flex-col items-start px-[11px] py-[4px] relative rounded-[4px] shrink-0"
                data-node-id="1:217"
                data-name="Container"
              >
                <div
                  className="[word-break:break-word] flex flex-col font-['Inter:Regular'] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#dde3de] text-[21px] whitespace-nowrap"
                  data-node-id="1:218"
                >
                  <p className="leading-[32px]">Contact</p>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div
          className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full"
          data-node-id="1:219"
        >
          <div className="relative w-full shrink-0 px-[14px] pt-[14px] leading-[0]" data-node-id="1:220">
            <div
              className="relative h-[634px] w-full overflow-clip rounded-[4px]"
              data-node-id="1:221"
              style={{
                backgroundImage: heroBackground,
              }}
              data-name="Container"
            >
              <img alt="Electrotechnical Installation and Maintenance handbooks, 3D mock-up" className="apprenticeships-real absolute inset-0 size-full object-cover" src="/assets/apprenticeships/hero.jpg" />
            </div>
          </div>
          <div
            className="content-between flex flex-wrap h-[82px] items-center justify-between relative shrink-0 w-[calc(100%-28px)]"
            data-node-id="1:228"
            data-name="overview info"
          >
            <div className="h-0 relative shrink-0 w-full" data-node-id="1:229">
              <div className="absolute inset-[-0.5px_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine2} />
              </div>
            </div>
            <div
              className="[word-break:break-word] font-['Avenir:Roman'] h-[70px] leading-[0] not-italic relative shrink-0 text-[0px] text-[#dde3de] whitespace-nowrap"
              data-node-id="1:230"
            >
              <p className="leading-[32px] mb-0 text-[24px]">Industry</p>
              <p className="font-['Avenir:Heavy'] font-bold leading-[32px] text-[24px]">Education</p>
            </div>
            <div
              className="[word-break:break-word] font-['Avenir:Roman'] h-[70px] leading-[0] not-italic relative shrink-0 text-[0px] text-[#dde3de] whitespace-nowrap"
              data-node-id="1:231"
            >
              <p className="leading-[32px] mb-0 text-[24px]">Project type</p>
              <p className="font-['Avenir:Heavy'] font-bold leading-[32px] text-[24px]">Look &amp; Feel</p>
            </div>
            <div
              className="[word-break:break-word] font-['Avenir:Roman'] h-[70px] leading-[0] not-italic relative shrink-0 text-[0px] text-[#dde3de] whitespace-nowrap"
              data-node-id="1:232"
            >
              <p className="leading-[32px] mb-0 text-[24px]">Role</p>
              <p className="font-['Avenir:Heavy'] font-bold leading-[32px] text-[24px]">Graphic Designer</p>
            </div>
            <div
              className="[word-break:break-word] font-['Avenir:Roman'] h-[70px] leading-[0] not-italic relative shrink-0 text-[0px] text-[#dde3de] whitespace-nowrap"
              data-node-id="1:233"
            >
              <p className="leading-[32px] mb-0 text-[24px]">Organisation</p>
              <p className="font-['Avenir:Heavy'] font-bold leading-[32px] text-[24px]">Pearson</p>
            </div>
            <div
              className="[word-break:break-word] font-['Avenir:Roman'] h-[70px] leading-[0] not-italic relative shrink-0 text-[0px] text-[#dde3de] whitespace-nowrap"
              data-node-id="1:234"
            >
              <p className="leading-[32px] mb-0 text-[24px]">Location</p>
              <p className="font-['Avenir:Heavy'] font-bold leading-[32px] text-[24px]">London</p>
            </div>
            <div className="h-0 relative shrink-0 w-full" data-node-id="1:235">
              <div className="absolute inset-[-0.5px_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine2} />
              </div>
            </div>
          </div>
          <div
            className="[word-break:break-word] content-stretch flex gap-[333px] items-start leading-[0] pt-[16px] px-[16px] relative shrink-0 w-full"
            data-node-id="1:236"
            data-name="Section"
          >
            <div
              className="flex flex-col font-['Jaro:Regular'] h-[84px] justify-center relative shrink-0 text-[96px] text-[#dde3de] w-[621px]"
              data-node-id="1:237"
              style={{ fontVariationSettings: '"opsz" 6' }}
            >
              <p className="leading-[32px] whitespace-nowrap">APPRENTICESHIPS</p>
            </div>
            <div
              className="flex flex-col font-['Inter:Medium'] font-medium justify-center not-italic relative shrink-0 text-[#dde3de] text-[27px] text-justify tracking-[-0.53px] w-[454px]"
              data-node-id="1:238"
            >
              <p className="leading-[31px] whitespace-pre-wrap">{`          Our app helps young wheelchair users enjoy the nightlife in Barcelona in a comfortable, safe and efficient way, allowing them to integrate with other young people and be free and independent.`}</p>
            </div>
          </div>
          <div
            className="content-stretch flex items-start pb-[16px] pt-[64px] px-[16px] relative shrink-0 w-full"
            data-node-id="1:239"
            data-name="Section"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jaro:Regular'] h-[84px] justify-center leading-[0] relative shrink-0 text-[64px] text-[#dde3de] w-[621px]"
              data-node-id="1:240"
              style={{ fontVariationSettings: '"opsz" 6' }}
            >
              <p className="leading-[32px]">BRIEFING</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start px-[16px] relative shrink-0 w-full"
            data-node-id="1:241"
          >
            <div
              className="content-stretch flex gap-[95px] h-[349px] items-start relative shrink-0 w-full"
              data-node-id="1:243"
            >
              <div
                className="content-stretch flex flex-col items-start relative shrink-0 w-[697px]"
                data-node-id="1:244"
              >
                <div
                  className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal items-start not-italic relative shrink-0 text-[24px] tracking-[-0.53px] w-full"
                  data-node-id="1:245"
                >
                  <div
                    className="h-[220px] leading-[0] relative shrink-0 text-[#dde3de] w-full"
                    data-node-id="1:246"
                  >
                    <ol className="list-decimal mb-0" start="1">
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">
                          Help people with disabilities enjoy nightlife in Barcelona
                        </span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">Promote inclusive social spaces</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">
                          Create a network of information and verification in real time
                        </span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">
                          Create and inclusive, efficient and trustable tool
                        </span>
                      </li>
                      <li className="ms-[36px]">
                        <span className="leading-[31px]">
                          Create an user experience adapted to the needs and preferences of the user
                        </span>
                      </li>
                    </ol>
                    <p className="leading-[31px]">​</p>
                  </div>
                  <p
                    className="h-[224px] leading-[31px] relative shrink-0 text-[#dde3de] w-full"
                    data-node-id="1:247"
                  >{`We were a team of four designers with different levels of expertise. Each one took one of two research topics that we synchronised at several times. All of us together took decisions on the user experience, interactions and visual design. `}</p>
                </div>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-center relative shrink-0 w-[calc(100%-32px)]"
            data-node-id="1:256"
          >
            <div
              className="content-stretch flex flex-col items-start py-[16px] relative shrink-0 w-full"
              data-node-id="1:257"
            >
              <div
                className="[word-break:break-word] content-stretch flex items-start justify-between leading-[0] not-italic px-[32px] relative shrink-0 text-[#dde3de] w-full"
                data-node-id="1:258"
              >
                <div
                  className="font-['Avenir:Roman'] h-[172px] relative shrink-0 text-[0px] w-[622px]"
                  data-node-id="1:259"
                >
                  <ul className="list-disc mb-0 text-[24px]">
                    <li className="mb-0 ms-[36px]">
                      <span className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[31px] not-italic text-[24px] tracking-[-0.53px]">
                        <strong className="font-['Inter'] font-bold">Observation</strong> of people
                        with disabilities on public transport, the street and what they have to say
                        on social media.
                      </span>
                    </li>
                    <li className="ms-[36px]">
                      <span className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[31px] not-italic text-[24px] tracking-[-0.53px]">
                        <strong className="font-['Inter'] font-bold">Interviews</strong> with people
                        with temporary or permanent disabilities
                      </span>
                    </li>
                  </ul>
                  <p className="leading-[32px] mb-0 text-[24px] whitespace-pre-wrap">​</p>
                  <p className="leading-[32px] mb-0 text-[24px] whitespace-pre-wrap">​</p>
                  <p className="leading-[32px] text-[24px] whitespace-pre-wrap">​</p>
                </div>
                <ul
                  className="block font-['Inter:Regular'] font-normal h-[199px] list-disc relative shrink-0 text-[24px] tracking-[-0.53px] w-[622px]"
                  data-node-id="1:260"
                >
                  <li className="mb-0 ms-[36px]">
                    <span className="leading-[31px]">
                      <strong className="font-['Inter'] font-bold">Desk research</strong>, reports
                      and talks from associations and communities that fight for accessibility
                    </span>
                  </li>
                  <li className="ms-[36px]">
                    <span className="leading-[31px]">
                      <strong className="font-['Inter'] font-bold">Benchmarking</strong> of digital
                      services that operate in the leisure sector or have accessibility
                      functionalities.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-center relative shrink-0 w-[1267px]"
            data-node-id="1:261"
          >
            <div
              className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
              data-node-id="1:262"
            >
              <p className="font-['Inter:Regular'] leading-[31px] max-w-[900px] pb-[16px] text-[#dde3de] text-[24px] tracking-[-0.53px]">
                There was no similar app on the market so the benchmarking was done against the
                functionalities of other apps of the leisure sector.
              </p>
              <div
                className="content-center flex flex-wrap gap-[16px] items-center relative shrink-0 w-full"
                data-node-id="1:264"
              >
                <p className="font-['Inter:Regular'] leading-[31px] max-w-[900px] pb-[16px] pt-[32px] text-[#dde3de] text-[24px] tracking-[-0.53px] w-full">
                  As one of the aims is to integrate people with disabilities with people without
                  them two personas were created: Ana, a user with mobility issues, and Ruth, her
                  friend without mobility issues. Both of them are involved, in different ways, to
                  create a party plan that is fun and safe for both of them.
                </p>
                <p className="basis-full font-['Inter:Regular'] leading-[31px] pb-[16px] pr-[362px] pt-[32px] shrink-0 text-[#dde3de] text-[24px] tracking-[-0.53px]">
                  In order to understand the personas better we created user flows and user
                  journeys with empathy maps.
                </p>
                <p className="basis-full font-['Inter:Regular'] leading-[31px] pb-[16px] pr-[362px] pt-[32px] shrink-0 text-[#dde3de] text-[24px] tracking-[-0.53px]">
                  The navigation tree gives us a clear image of how the users can move in the app.
                </p>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-full"
            data-node-id="1:270"
          >
            <div
              className="content-stretch flex flex-col items-center relative shrink-0 w-[calc(100%-32px)]"
              data-node-id="1:272"
            >
              <div
                className="content-stretch flex flex-col items-start py-[16px] relative shrink-0 w-full"
                data-node-id="1:273"
              >
                <div
                  className="[word-break:break-word] content-stretch flex items-start justify-between not-italic px-[32px] relative shrink-0 text-[#dde3de] tracking-[-0.53px] w-full"
                  data-node-id="1:274"
                >
                  <div
                    className="font-['Inter:Regular'] font-normal h-[196px] leading-[0] relative shrink-0 text-[24px] w-[622px]"
                    data-node-id="1:275"
                  >
                    <ul className="list-disc mb-0">
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">Current apps aren’t satisfying</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">
                          Gap between legislation and its application
                        </span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">Negative emotions</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">{`Wish to participate in the solutions `}</span>
                      </li>
                      <li className="ms-[36px]">
                        <span className="leading-[31px]">{`Community is important to keep service updated but has limitations `}</span>
                      </li>
                    </ul>
                    <p className="leading-[31px] mb-0 whitespace-pre-wrap">​</p>
                    <p className="leading-[31px] mb-0 whitespace-pre-wrap">​</p>
                    <p className="leading-[31px] whitespace-pre-wrap">​</p>
                  </div>
                  <p
                    className="font-['Inter:Medium'] font-medium leading-[31px] relative self-stretch shrink-0 text-[27px] w-[622px] whitespace-pre-wrap"
                    data-node-id="1:276"
                  >{`There is a need to design and develop better apps  and improve awareness and empathy towards wheelchair users.`}</p>
                </div>
              </div>
            </div>
          </div>
          <div
            className="content-stretch flex items-start pb-[16px] pt-[64px] px-[16px] relative shrink-0 w-full"
            data-node-id="1:279"
            data-name="Section"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jaro:Regular'] h-[84px] justify-center leading-[0] relative shrink-0 text-[64px] text-[#dde3de] w-[621px]"
              data-node-id="1:280"
              style={{ fontVariationSettings: '"opsz" 6' }}
            >
              <p className="leading-[32px]">DESIGN</p>
            </div>
          </div>
          <div className="flex flex-col gap-[16px] px-[16px] w-full">
            <img alt="Apprenticeships digital resource icons" className="apprenticeships-real w-full" src="/assets/apprenticeships/digital-icons.webp" />
            <img alt="Electrotechnical Installation and Maintenance handbooks, 3D mock-up" className="apprenticeships-real w-full" src="/assets/apprenticeships/book-mockup.webp" />
            <img alt="Electrotechnical Book A intro screen" className="apprenticeships-real w-full" src="/assets/apprenticeships/intro-screen.jpg" />
            <img alt="Apprenticeships handbook covers" className="apprenticeships-real w-full" src="/assets/apprenticeships/covers.webp" />
            <div className="grid grid-cols-2 gap-[16px] w-full">
              <img alt="Adult Care handbook spreads" className="apprenticeships-real w-full" src="/assets/apprenticeships/spreads-adult-care.webp" />
              <img alt="Electrotechnical handbook spreads" className="apprenticeships-real w-full" src="/assets/apprenticeships/spreads-electrotechnical.webp" />
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start px-[16px] relative shrink-0 w-full"
            data-node-id="1:281"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jaro:Regular'] h-[84px] justify-center leading-[0] relative shrink-0 text-[52px] text-[#dde3de] w-full"
              data-node-id="1:282"
              style={{ fontVariationSettings: '"opsz" 6' }}
            >
              <p className="leading-[32px]">Functionalities</p>
            </div>
            <div
              className="content-stretch flex items-start justify-between relative shrink-0 w-full"
              data-node-id="1:283"
            >
              <ul
                className="[word-break:break-word] block font-['Inter:Regular'] font-normal h-[181px] leading-[0] list-disc not-italic relative shrink-0 text-[24px] text-[#dde3de] tracking-[-0.53px] w-[625px]"
                data-node-id="1:284"
              >
                <li className="mb-0 ms-[36px]">
                  <span className="leading-[31px]">Custom profile</span>
                </li>
                <li className="mb-0 ms-[36px]">
                  <span className="leading-[31px]">{`Route and space visualisation `}</span>
                </li>
                <li className="mb-0 ms-[36px]">
                  <span className="leading-[31px]">Create and save plans</span>
                </li>
                <li className="mb-0 ms-[36px]">
                  <span className="leading-[31px]">Verified opinions</span>
                </li>
                <li className="ms-[36px]">
                  <span className="leading-[31px]">Real time updates</span>
                </li>
              </ul>
            </div>
          </div>
          <div
            className="content-stretch flex items-start pb-[16px] pt-[64px] px-[16px] relative shrink-0 w-full"
            data-node-id="1:409"
            data-name="Section"
          >
            <div
              className="[word-break:break-word] flex flex-col font-['Jaro:Regular'] h-[84px] justify-center leading-[0] relative shrink-0 text-[64px] text-[#dde3de] w-[621px]"
              data-node-id="1:410"
              style={{ fontVariationSettings: '"opsz" 6' }}
            >
              <p className="leading-[32px]">{`FINAL REFLECTIONS`}</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start px-[16px] relative shrink-0 w-full"
            data-node-id="1:411"
          >
            <p className="font-['Inter:Regular'] leading-[31px] max-w-[900px] pb-[16px] text-[#dde3de] text-[24px] tracking-[-0.53px]">
              It was a well received project in the class that the teachers believed could have a
              positive impact on young wheelchair users when successfully introduced to the market.
              It got us 9/10.
            </p>
            <div
              className="content-stretch flex flex-col h-[628px] items-start relative shrink-0 w-[calc(100%-28px)]"
              data-node-id="1:413"
            >
              <div
                className="content-stretch flex h-[628px] items-start px-[13px] relative shrink-0 w-full"
                data-node-id="1:414"
              >
                <div
                  className="absolute content-stretch flex h-[628px] items-start left-0 top-0 w-[calc(100%-28px)]"
                  data-node-id="1:415"
                  data-name="mockups moonride"
                >
                  <div
                    className="content-stretch flex flex-[1_0_0] gap-[64px] items-start min-w-px py-[32px] relative"
                    data-node-id="1:416"
                  >
                    <ul
                      className="[word-break:break-word] block font-['Inter:Regular'] font-normal h-[439px] leading-[0] list-disc not-italic relative shrink-0 text-[#dde3de] text-[24px] tracking-[-0.53px] w-[452px]"
                      data-node-id="1:417"
                    >
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">{`Complete flows `}</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">{`User tests `}</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">Front/Back-end development</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">Social aspect</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">
                          Accessibility for users with other types of disabilities
                        </span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">{`Network of accessible venues `}</span>
                      </li>
                      <li className="mb-0 ms-[36px]">
                        <span className="leading-[31px]">
                          AI for routes, suggestions and customer services
                        </span>
                      </li>
                      <li className="ms-[36px]">
                        <span className="leading-[31px]">Footprint optimization</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Shared footer, outside the scaled 1440px page so it matches the home page. */}
    <SiteFooter />
    </>
  );
}
