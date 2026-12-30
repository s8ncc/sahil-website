export const PORTFOLIO_DOCUMENTS = {
  resume: { title: "Sahil Singh — Résumé", pdf: "/sahil-singh-resume.pdf" },
  geml: { title: "GEML", pdf: "/papers/geml-paper.pdf" },
  "bpc-fno": { title: "BPC-FNO", pdf: "/papers/bpc-fno-paper.pdf" },
  mineocclude: { title: "MineOcclude", pdf: "/papers/mineocclude-paper.pdf" },
  "mig-pino": { title: "MIG-PINO", pdf: "/papers/mig-pino-paper.pdf" },
} as const;

export type DocumentSlug = keyof typeof PORTFOLIO_DOCUMENTS;

export function documentViewerPath(slug: DocumentSlug) {
  return `/read/${slug}`;
}
