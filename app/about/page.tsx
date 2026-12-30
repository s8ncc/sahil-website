import type { Metadata } from "next";
import Fold from "../components/fold";
import Footer from "../components/footer";
import SiteNav from "../components/site-nav";
import { linkTexts } from "../data/links";
import { AFFILIATIONS } from "../data/portfolio";
import { ABOUT_SECTIONS } from "./about-copy";

export const metadata: Metadata = {
  title: "About Sahil",
  description: "A closer look at Sahil's research, learning, and projects.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutPage() {
  const [intro, ...sections] = ABOUT_SECTIONS;

  return (
    <>
      <SiteNav active="about" />
      <main className="page">
        <h1 className="page-title" id="about-title">
          {intro.paragraphs[0]}
        </h1>
        <p className="page-lead">{linkTexts([intro.paragraphs[1]])}</p>

        <div className="folds">
          <Fold id="affiliations" title="Affiliations">
            <ul>
              {AFFILIATIONS.map((item) => (
                <li key={item.name}>
                  <strong>{linkTexts([item.name])}</strong>: {item.role}
                </li>
              ))}
            </ul>
          </Fold>
          <article aria-label="About Sahil biography">
            {sections.map((section) => (
              <Fold id={section.id} key={section.id} title={section.title}>
                {linkTexts(section.paragraphs).map((paragraph, index) => (
                  <p key={section.paragraphs[index]}>{paragraph}</p>
                ))}
              </Fold>
            ))}
          </article>

        </div>
      </main>
      <Footer />
    </>
  );
}
