import type { ReactNode } from "react";
import header from "../content/header.html?raw";
import footer from "../content/footer.html?raw";

export function SitePage({ html, children }: { html: string; children?: ReactNode }) {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: header }} />
      <main id="main">
        {html ? <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} /> : null}
        {children}
      </main>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: footer }} />
    </>
  );
}
