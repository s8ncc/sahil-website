import { LINK_TARGETS } from "../data/portfolio";
import CopyEmail from "./copy-email";

export default function Footer() {
  return (
    <footer className="footer">
      <CopyEmail />
      <a href={LINK_TARGETS.x} target="_blank" rel="noreferrer">
        X
      </a>
      <a
        href="https://vercel.com/docs/analytics/privacy-policy"
        target="_blank"
        rel="noreferrer"
      >
        Privacy
      </a>
    </footer>
  );
}
