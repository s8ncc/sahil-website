import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteNav from "../../components/site-nav";
import { PORTFOLIO_DOCUMENTS, type DocumentSlug } from "../documents";

type ViewerProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(PORTFOLIO_DOCUMENTS).map((slug) => ({ slug }));
}

function getDocument(slug: string) {
  if (!Object.hasOwn(PORTFOLIO_DOCUMENTS, slug)) {
    notFound();
  }

  return PORTFOLIO_DOCUMENTS[slug as DocumentSlug];
}

export async function generateMetadata({ params }: ViewerProps): Promise<Metadata> {
  const { title } = getDocument((await params).slug);
  return { title, robots: { index: false, follow: true } };
}

export default async function DocumentViewer({ params }: ViewerProps) {
  const { title, pdf } = getDocument((await params).slug);

  return (
    <>
      <SiteNav active="document" />
      <main className="document-viewer" aria-labelledby="document-title">
        <header className="document-viewer-header">
          <h1 id="document-title">{title}</h1>
          <a href={pdf}>
            Open PDF directly
          </a>
        </header>
        <iframe className="document-viewer-frame" src={pdf} title={`${title} PDF`} />
      </main>
    </>
  );
}
