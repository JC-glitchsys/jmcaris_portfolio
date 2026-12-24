import { Mail } from "lucide-react";
import { Reveal, SectionHeading } from "../sumi/Ink";
import { asset } from "../sumi/hooks";

const facts = [
  ["Education", "BS Information Technology, Database Systems, Mindanao State University"],
  ["Publication", "Layout Editor/Artist at The Cursor since February 2025"],
  ["Eligibility", "Civil Service Professional, May 2025"],
  ["Soft skills", "Time management, adaptability, communication"],
];

export default function AboutMe() {
  return (
    <section id="about" className="scroll-mt-12 py-16 sm:py-24">
      <SectionHeading eyebrow="About Me" subtitle="Who I am, what I study, and what I enjoy making.">
        A little about <span className="sumi-accent">me.</span>
      </SectionHeading>
      <Reveal>
        <div className="about-panel grid gap-10 p-6 sm:p-12 md:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:p-16">
          <figure className="mx-auto w-full max-w-[200px] self-start md:max-w-none text-center">
            <img src={asset("images/profile-brown.jpg")} alt="Jonaidah Caris" loading="lazy" className="about-photo aspect-[4/5] w-full object-cover object-top" />
            <figcaption className="sumi-text-sm mt-4">Marawi, Lanao del Sur</figcaption>
          </figure>
          <div>
            <h2 className="sumi-h2 !tracking-[0.02em]">Hi, I’m Jonaidah!</h2>
            <p className="sumi-text mt-5 max-w-[58ch]">
              I’m a BS Information Technology student focused on frontend development, with interests in UI/UX and graphic design.
              I worked as UI designer and frontend developer for Lakbay Lanao, and my layout work at The Cursor sharpened my eye
              for composition, typography and visual hierarchy.
            </p>
            <dl className="mt-8">
              {facts.map(([term, detail]) => (
                <div key={term} className="about-row grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-4">
                  <dt className="sumi-text-sm">{term}</dt>
                  <dd className="sumi-text !leading-relaxed">{detail}</dd>
                </div>
              ))}
            </dl>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=jmcarisss%40gmail.com&su=Resume%20request" target="_blank" rel="noreferrer" className="sumi-btn sumi-btn-pill sumi-btn-solid mt-6">
              <Mail className="size-4" aria-hidden="true" /> Request resume
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
