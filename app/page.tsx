import { InstallAnchorRelease } from "./InstallAnchorRelease";
import { SiteNav } from "./SiteNav";
import { SiteFooter } from "./SiteFooter";
import index from "../public/script-data/index.json";
import { countLabel } from "./count-label.mjs";

export const dynamic = "force-static";

export default function Home() {
  return (
    <main>
      <InstallAnchorRelease />
      <section className="hero">
        <picture>
          <img
            className="hero-backdrop"
            src="./forest-hero.png"
            alt=""
            aria-hidden="true"
          />
        </picture>
<picture>
          <img
            className="hero-backdrop hero-backdrop-soft"
            src="./forest-hero.png"
            alt=""
            aria-hidden="true"
          />
        </picture>
        <SiteNav
          releaseHref="./"
          scriptHref="./script/"
          currentPage="release"
        />

        <div className="hero-grid shell">
          <div className="hero-copy">
            <p className="eyebrow">An English translation by MAO</p>
            <h1>
              SAIHATE
              <br />
              NO&nbsp;IMA
            </h1>
            <p className="dek">
              <em>Saihate no Ima</em>, now in English for the first time.
              A complete translation from the Japanese, with attention to
              accuracy, character voice, and natural literary English.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="https://github.com/MAO-TLs/saihate-no-ima/releases/download/v2.0.0/saihate-no-ima-v2.0.0.zip">
                Download English patch
                <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-secondary" href="./script/">
                Read script
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <p className="compatibility">Japanese COMPLETE edition required · Windows + Wine · 21.3 MB · <a href="#install">Installation instructions</a> · <a href="https://github.com/MAO-TLs/saihate-no-ima/releases/tag/v2.0.0">Release notes</a></p>
          </div>

          <div aria-hidden="true" />
        </div>
      </section>

      <section className="release-strip" aria-label="Release information">
        <div className="shell release-grid">
          <div>
            <span className="release-label">Patch version</span>
            <strong>v2.0.0</strong>
          </div>
          <div>
            <span className="release-label">Coverage</span>
            <strong>Main game</strong>
          </div>
          <div>
            <span className="release-label">Reader passages</span>
            <strong>{index.totalLines.toLocaleString("en-US")}</strong>
          </div>
          <div>
            <span className="release-label">Status</span>
            <strong className="release-status">Released</strong>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <p className="eyebrow">Read online</p>
          <h2>Browse the complete script</h2>
          <p>
            Read the Japanese and MAO English script side by side, with scene
            search, corpus search, direct passage links, and hover-over hyperlinks.
            The reader contains {countLabel(index.totalLines, "bilingual passage")}.
          </p>
        </div>
        <a className="text-link" href="./script/">
          Open the script browser <span aria-hidden="true">→</span>
        </a>
      </section>

      <section className="install-section" id="install">
        <div className="section shell">
          <div className="install-heading">
            <div className="section-heading">
              <p className="eyebrow">Installation</p>
              <h2>How to install the patch</h2>
            </div>
            <p className="install-requirement">
              Requires your own legally obtained Windows copy of
              {" "}<em>Saihate no Ima COMPLETE</em> (Farthest2015).
              Other editions are not supported. Follow the installation instructions
              bundled with the download.
            </p>
          </div>

          <ol className="install-steps">
            <li>
              <span>01</span>
              <div>
                <h3>Back up the originals</h3>
                <p>Keep a backup of your unmodified Japanese installation and saves before applying the English patch.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Apply the English patch</h3>
                <p>Close the game and extract the ZIP. If an older English patch is installed, restore the Japanese files with its matching package first. Run Install.cmd on the original Japanese installation, then run Verify.cmd. Keep the package and backups for Restore.cmd.</p>
                <p>Optional movie subtitles are installed separately. See movies/README.md for installation and the movie-end repair by desidia-cyber. The scrolling-text twitch is separate and is not claimed fixed.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Start the game</h3>
                <p>Start the patched game as directed in the bundled README. Keep your original Japanese files and saves backed up.</p>
              </div>
            </li>
          </ol>
          <aside className="install-warning">
            <strong>Translation patch</strong>
            <p>This is an unofficial, noncommercial translation patch. It does not include the original game; your legally obtained supported Japanese installation is required.</p>
          </aside>
        </div>
      </section>

      <section className="section shell credits-section">
        <div className="section-heading">
          <p className="eyebrow">Credits</p>
          <h2>MAO Translations</h2>
        </div>
        <dl className="credits">
          <div>
            <dt>Project Lead</dt>
            <dd>MAO</dd>
          </div>
          <div>
            <dt>Translator</dt>
            <dd>GPT-6.3 Astra</dd>
          </div>
          <div>
            <dt>Special Thanks</dt>
            <dd>The People</dd>
          </div>
          <div>
            <dt>Movie Playback Fix</dt>
            <dd><a href="https://github.com/MAO-TLs/saihate-no-ima/pull/34">desidia-cyber</a></dd>
          </div>
        </dl>
        <p className="report-link">Found a problem? <a href="mailto:maotranslations@gmail.com">Email MAO</a> with the patch version and operating system and a screenshot or passage link.</p>
      </section>

      <SiteFooter />
    </main>
  );
}
