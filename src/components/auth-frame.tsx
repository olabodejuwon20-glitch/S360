import type { ReactNode } from "react";
import { brand } from "@/brand/config";

export function AuthFrame({ children }: { children: ReactNode }) {
  return (
    <main className="site">
      <header className="masthead"><span className="wordmark">{brand.name}</span></header>
      <div className="spread">
        <aside className="brand-panel" aria-label={brand.name}>
          <div className="landscape" aria-hidden="true">
            <span className="sun" /><i className="ridge far" /><i className="ridge middle" /><i className="ridge near" />
          </div>
          <div className="brand-copy"><p>{brand.promise}</p><h2>{brand.tagline}</h2></div>
        </aside>
        <section className="form-panel">{children}</section>
      </div>
    </main>
  );
}
