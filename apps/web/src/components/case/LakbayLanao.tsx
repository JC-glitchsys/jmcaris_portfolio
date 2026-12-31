import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "../sumi/Ink";
import ShotSlider from "./ShotSlider";
import { asset } from "../sumi/hooks";

const LIVE = "https://lakbay-lanao-system-9e744.web.app/";
const shot = (file: string) => asset(`gallery/frontend-projects/LAKBAY LANAO/${file}`);
const STACK = "React.js, Tailwind CSS, Node.js, Express.js, Firebase, ChromaDB, Cloudinary, Google Maps API";
const SHOTS = [
  "Screenshot 2026-12-30 154152.png",
  "Screenshot 2026-12-30 155204.png",
  "Screenshot 2026-12-30 155719.png",
  "Screenshot 2026-12-31 223320.png",
  "Screenshot 2026-12-31 223404.png",
  "Screenshot 2026-12-31 223520.png",
  "Screenshot 2026-12-31 223632.png",
  "Screenshot 2026-12-31 223648.png",
  "Screenshot 2026-12-31 223715.png",
].map(shot);
const WORK = [
  ["Interface", "Built the interface with React.js and Tailwind CSS, with Google Maps for interactive destination tracking."],
  ["Chatbot", "Built a Retrieval-Augmented Generation (RAG) workflow with ChromaDB as the vector store."],
  ["Backend", "Built a Node.js and Express.js API, with Firebase for data, sign-in and hosting, and Cloudinary for media."],
  ["Data", "The platform uses tourism data gathered in coordination with the Provincial Tourism, Culture, and the Arts Office (PTCAO) of Lanao del Sur."],
];

const liveButton = (
  <a href={LIVE} target="_blank" rel="noreferrer" className="sumi-btn sumi-btn-pill sumi-btn-live">
    Live view <ArrowUpRight className="size-4" aria-hidden="true" />
  </a>
);

export function FeaturedProject() {
  return (
    <Reveal>
      <article className="about-panel mb-12 grid items-center gap-4 p-4 sm:p-6 md:grid-cols-[1.25fr_1fr] md:gap-6">
        <div className="min-w-0"><ShotSlider images={SHOTS} label="LAKBAY LANAO preview" /></div>
        <div className="flex flex-col justify-center px-2 py-4 sm:px-4 lg:px-8">
          <p className="sumi-pill sumi-label self-start">Featured project, 2026</p>
          <h3 className="sumi-h2 featured-project-title mt-5 !text-[clamp(1.4rem,2.8vw,2rem)]">Lakbay Lanao</h3>
          <p className="sumi-text mt-4">A chatbot-enabled tourist guide for Lanao del Sur. I worked as UI designer, frontend developer and QA.</p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
            {["React", "Tailwind CSS", "Firebase", "ChromaDB"].map((t) => <li key={t} className="sumi-tile sumi-text-sm px-3 py-1">{t}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/lakbay-lanao" className="sumi-btn sumi-btn-pill sumi-btn-solid">Read case study</Link>
            {liveButton}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function LakbayLanaoCase() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Lakbay Lanao case study | Jonaidah Caris";
    return () => { document.title = prev; };
  }, []);

  return (
    <article className="mx-auto max-w-4xl py-14 sm:py-20">
      <Link to={{ pathname: "/", hash: "#projects" }} className="sumi-label">← Back to projects</Link>
      <h1 className="sumi-h2 mt-8">Lakbay Lanao</h1>
      <p className="sumi-text mt-4 max-w-2xl">A chatbot-enabled, web-based tourist guide system for Lanao del Sur, developed with Janisah A. Macarimbang.</p>
      <dl className="sumi-text mt-6 grid gap-4 sm:grid-cols-2">
        <div><dt className="sumi-label">My role</dt><dd>UI designer, frontend developer, QA</dd></div>
        <div><dt className="sumi-label">Built with</dt><dd>{STACK}</dd></div>
      </dl>
      <div className="mt-6">{liveButton}</div>
      <div className="mt-10"><ShotSlider images={SHOTS} label="LAKBAY LANAO screenshots" /></div>
      <h2 className="sumi-h3 mt-14">From challenge to solution</h2>
      <section className="case-flow mt-4" aria-label="Project challenge and response">
        <div className="case-flow-side">
          <p className="case-flow-label">The challenge</p>
          <h3 className="case-flow-heading">Tourism information was scattered and hard to explore.</h3>
          <p className="sumi-text mt-3">Promotion relied mostly on social media, while the existing website was incomplete and static. PTCAO needed one interactive platform to help promote the province.</p>
        </div>
        <div className="case-flow-connector" aria-hidden="true"><ArrowRight className="size-5" /></div>
        <div className="case-flow-side case-flow-response">
          <p className="case-flow-label">What we built</p>
          <h3 className="case-flow-heading">One guide for discovering Lanao del Sur.</h3>
          <p className="sumi-text mt-3">Tourists can explore destinations, ask GARI for help, prepare itineraries and leave ratings. PTCAO staff manage content, while administrators oversee accounts, analytics and the chatbot’s knowledge base.</p>
          <p className="sumi-text-sm mt-4">Built iteratively in close coordination with PTCAO.</p>
        </div>
      </section>
      <h2 className="sumi-h3 mt-14">What I worked on</h2>
      {WORK.map(([title, text]) => (
        <section key={title} className="about-panel mt-4 p-6 sm:p-8">
          <h3 className="sumi-label">{title}</h3>
          <p className="sumi-text mt-2 max-w-2xl">{text}</p>
        </section>
      ))}
      <h2 className="sumi-h3 mt-14">Evaluation results</h2>
      <p className="sumi-text mt-4">2 PTCAO staff and 48 tourists evaluated the system using the USE framework.</p>
      <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
        {[["4.38", "Overall average"], ["4.45", "Ease of learning"], ["4.24", "Ease of use"]].map(([score, label]) => (
          <div key={label} className="about-panel flex flex-col-reverse p-4">
            <dt className="sumi-text-sm">{label}</dt>
            <dd className="score">{score}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
