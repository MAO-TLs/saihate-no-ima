import { readFileSync } from "node:fs";
const { version } = JSON.parse(readFileSync("public/script-data/index.json", "utf8"));
import { SiteNav } from "../SiteNav";
import { SiteFooter } from "../SiteFooter";
import { ScriptBrowser } from "./ScriptBrowser";
export default function ScriptPage() { return <main className="reader-page">
  <header className="reader-header"><SiteNav releaseHref="../" scriptHref="./" currentPage="script" />
  <div className="reader-intro shell"><p className="eyebrow">Saihate no Ima · Script version v{version}</p><h1>Script browser</h1><label className="reader-help"><input type="checkbox" aria-controls="reader-guide" />Reader help</label><p id="reader-guide">Read <em>Saihate no Ima</em> beside its Japanese source, search the script, and follow its hyperlinks. Hover over a hyperlink to read its original Japanese or English destination.</p></div></header>
  <ScriptBrowser />
  <SiteFooter /></main>; }
