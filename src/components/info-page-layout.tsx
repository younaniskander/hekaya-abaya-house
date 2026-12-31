import type { ReactNode } from "react";

import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export interface InfoPageLayoutProps {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
  lines?: string[];
}

export function InfoPageLayout({ eyebrow, title, intro, children, lines = [] }: InfoPageLayoutProps) {
  return (
    <main className="info-page content-section">
      <div className="info-page-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="info-intro">{intro}</p></div>
      {lines.length > 0 && <div className="info-lines">{lines.map((line, index) => <p key={line}><span>{String(index + 1).padStart(2, "0")}</span>{line}</p>)}</div>}
      {children}
      <Link className="text-link info-back-link" to="/">ارجعي للرئيسية <ArrowLeft size={16} aria-hidden="true" /></Link>
    </main>
  );
}