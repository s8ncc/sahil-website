import type { ReactNode } from "react";

/** A section that starts closed. The hint says what's inside without opening it. */
export default function Fold({
  id,
  title,
  hint,
  children,
}: {
  id: string;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <details className="fold" id={id}>
      <summary>
        <h2>{title}</h2>
        {hint ? <p>{hint}</p> : null}
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
