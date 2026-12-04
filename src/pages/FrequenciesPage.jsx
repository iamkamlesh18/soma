import React from "react";

export const pageData = {
  route: "/frequencies",
  title: "Frequencies & Tones — Sōma",
  description:
    "Solfeggio-inspired, planetary and ambient tones synthesized live in your browser, with context about their traditional associations and limits.",
  page: "frequencies",
  scripts: ["assets/js/frequencies.js"],
  hasFooter: true,
  upNext: [],
  chakras: [],
};

export default function FrequenciesPage() {
  return (
    <main id="top">
      <FrequenciesHero />
      <FrequenciesSubnav />
      <FrequenciesAll />
      <FrequenciesSolfeggio />
      <FrequenciesOther />
      <FrequenciesSection6 />
    </main>
  );
}

function FrequenciesHero() {
  return (
    <section className={"page-hero"}>
      <div>
        <p className={"breadcrumb reveal"}>
          <a href={"./"}>{"Home"}</a>
          <span>{"/"}</span>
          {"Frequencies"}
        </p>
        <h1 className={"page-hero__title reveal"} data-delay={"80"}>
          {"Every "}
          <em>{"frequency"}</em>
          {","}
          <br />
          {"one press away."}
        </h1>
        <p className={"page-hero__lead reveal"} data-delay={"160"}>
          {
            "\n        Solfeggio-inspired, planetary and ambient tones, generated live in your browser.\n        Their traditional meanings are offered as reflection prompts, not evidence-based health claims.\n      "
          }
        </p>
      </div>
      <div className={"page-hero__aside"}>
        <div className={"stat-pill reveal"} data-delay={"220"}>
          <span>{"Frequencies"}</span>
          <b>{"20"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"300"}>
          <span>{"Range"}</span>
          <b>{"40–963 Hz"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"380"}>
          <span>{"Source"}</span>
          <b>{"live synth"}</b>
        </div>
      </div>
    </section>
  );
}

function FrequenciesSubnav() {
  return (
    <nav className={"subnav"} aria-label={"Frequency sections"}>
      <a href={"#all"}>{"All frequencies"}</a>
      <a href={"#solfeggio"}>{"Solfeggio"}</a>
      <a href={"#other"}>{"Other tones"}</a>
      <a href={"./chakras"}>{"By chakra →"}</a>
    </nav>
  );
}

function FrequenciesAll() {
  return (
    <section className={"section"} id={"all"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" The collection"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Tune "}
          <em>{"yourself"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Start one guided sequence to hear the tones in order, one at a time. Choose how long each tone plays; higher pitches are automatically softened."
          }
        </p>
      </div>
      <div
        className={"freq-session reveal"}
        role={"group"}
        aria-label={"Frequency listening sequence"}
      >
        <div className={"freq-session__settings"}>
          <div className={"freq-session__setting"}>
            <span className={"freq-session__label"}>{"Seconds per tone"}</span>
            <div
              className={"freq-session__choices"}
              role={"group"}
              aria-label={"Duration for each tone"}
            >
              <button
                className={"freq-session__choice"}
                type={"button"}
                data-session-duration={"10"}
                aria-pressed={"true"}
              >
                {"10s"}
              </button>
              <button
                className={"freq-session__choice"}
                type={"button"}
                data-session-duration={"20"}
                aria-pressed={"false"}
              >
                {"20s"}
              </button>
              <button
                className={"freq-session__choice"}
                type={"button"}
                data-session-duration={"30"}
                aria-pressed={"false"}
              >
                {"30s"}
              </button>
            </div>
          </div>
          <div className={"freq-session__setting"}>
            <span className={"freq-session__label"}>{"Listening profile"}</span>
            <div
              className={"freq-session__choices"}
              role={"group"}
              aria-label={"Listening profile"}
            >
              <button
                className={"freq-session__choice is-selected"}
                type={"button"}
                data-output-mode={"headphones"}
                aria-pressed={"true"}
              >
                {"Headphones"}
              </button>
              <button
                className={"freq-session__choice"}
                type={"button"}
                data-output-mode={"speaker"}
                aria-pressed={"false"}
              >
                {"Speakers"}
              </button>
            </div>
          </div>
          <label
            className={"freq-session__setting freq-session__level"}
            htmlFor={"freqMasterVolume"}
          >
            <span className={"freq-session__label"}>
              {"Overall level "}
              <output id={"freqMasterValue"} htmlFor={"freqMasterVolume"}>
                {"35%"}
              </output>
            </span>
            <input
              id={"freqMasterVolume"}
              type={"range"}
              min={"0"}
              max={"100"}
              value={"35"}
              aria-label={"Overall frequency level"}
            />
          </label>
        </div>
        <div className={"freq-session__actions"}>
          <button
            className={"btn btn--primary"}
            id={"freqPlaySequence"}
            type={"button"}
          >
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-play"}></use>
            </svg>
            <span>{"Play sequence"}</span>
          </button>
          <button
            className={"btn btn--text freq__stopall"}
            id={"freqStopAll"}
            type={"button"}
            disabled
          >
            {"Stop sequence"}
          </button>
        </div>
        <p
          className={"freq-session__status"}
          id={"freqSessionStatus"}
          role={"status"}
          aria-live={"polite"}
        >
          {"Ready · 10 seconds per tone. Higher pitches play more softly."}
        </p>
        <p className={"freq-session__note"}>
          {
            "Headphones and speakers set gentle level profiles; choose the actual output device in your system settings. Keep your device volume low and stop if listening feels uncomfortable."
          }
        </p>
      </div>
      <div className={"freq-toolbar reveal"}>
        <button className={"chip is-active"} data-filter={"all"}>
          {"All"}
        </button>
        <button className={"chip"} data-filter={"solfeggio"}>
          {"Solfeggio"}
        </button>
        <button className={"chip"} data-filter={"other"}>
          {"Other tones"}
        </button>
        <button className={"chip"} data-filter={"high"}>
          {"500 Hz +"}
        </button>
        <button className={"chip"} data-filter={"low"}>
          {"Under 300 Hz"}
        </button>
      </div>
      <div className={"freq-grid"} id={"freqGrid"}>
        <article
          className={"freq reveal"}
          data-hz={"174"}
          data-name={"Foundation"}
          data-tone-key={"174-foundation"}
          data-c1={"#7de3c9"}
          data-c2={"#3f9f8f"}
          data-delay={"0"}
          style={{ "--c1": "#7de3c9", "--c2": "#3f9f8f" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"174"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Foundation"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "A low, steady sine tone often used as a grounding drone. Choose it for the sound, not a promised physical effect."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.09s", height: "64%" }}></i>
            <i style={{ animationDelay: "-0.15s", height: "88%" }}></i>
            <i style={{ animationDelay: "-0.21s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.27s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "59%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Body · grounding"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"285"}
          data-name={"Restoration"}
          data-tone-key={"285-restoration"}
          data-c1={"#8fe0b8"}
          data-c2={"#4a9c74"}
          data-delay={"70"}
          style={{ "--c1": "#8fe0b8", "--c2": "#4a9c74" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"285"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Restoration"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "A soft low-mid tone for quiet listening. Claims that it repairs tissue are not established medical effects."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.18s", height: "88%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "35%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Low-mid · ambient"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"396"}
          data-name={"Liberation (UT)"}
          data-tone-key={"396-liberation-ut-"}
          data-c1={"#f0b07a"}
          data-c2={"#c25a3f"}
          data-delay={"140"}
          style={{ "--c1": "#f0b07a", "--c2": "#c25a3f" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"396"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Liberation (UT)"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "Modern Solfeggio lists associate UT with “liberation.” This is a symbolic tradition, not a proven emotional effect."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.27s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "68%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"UT · lower register"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"417"}
          data-name={"Change (RE)"}
          data-tone-key={"417-change-re-"}
          data-c1={"#f2a86a"}
          data-c2={"#c7682e"}
          data-delay={"210"}
          style={{ "--c1": "#f2a86a", "--c2": "#c7682e" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"417"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Change (RE)"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "Modern Solfeggio lists associate RE with change. Treat the meaning as a reflection prompt, not a promised outcome."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.36s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "90%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"RE · lower register"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"528"}
          data-name={"Miracles (MI)"}
          data-tone-key={"528-miracles-mi-"}
          data-c1={"#7fe9c0"}
          data-c2={"#2f9d78"}
          data-delay={"0"}
          style={{ "--c1": "#7fe9c0", "--c2": "#2f9d78" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"528"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Miracles (MI)"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "Often nicknamed “Miracles” in modern Solfeggio lists. DNA-repair claims are unsupported; this is simply a synthesized tone."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.45s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.59s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.65s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.71s", height: "94%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"MI · mid register"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"639"}
          data-name={"Connection (FA)"}
          data-tone-key={"639-connection-fa-"}
          data-c1={"#f5b3d0"}
          data-c2={"#c05788"}
          data-delay={"70"}
          style={{ "--c1": "#f5b3d0", "--c2": "#c05788" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"639"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Connection (FA)"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "Modern Solfeggio lists associate FA with connection. The label is symbolic and does not promise relationship effects."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.54s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "80%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.68s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.74s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.80s", height: "79%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"FA · mid register"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"741"}
          data-name={"Expression (SOL)"}
          data-tone-key={"741-expression-sol-"}
          data-c1={"#9fd6f5"}
          data-c2={"#3f82b8"}
          data-delay={"140"}
          style={{ "--c1": "#9fd6f5", "--c2": "#3f82b8" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"741"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Expression (SOL)"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "Modern Solfeggio lists associate SOL with expression. Listen for its pitch and texture; it does not detoxify the body."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.00s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.06s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.12s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.18s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "50%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"SOL · upper-mid"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"852"}
          data-name={"Intuition (LA)"}
          data-tone-key={"852-intuition-la-"}
          data-c1={"#a9a8f5"}
          data-c2={"#5148b8"}
          data-delay={"210"}
          style={{ "--c1": "#a9a8f5", "--c2": "#5148b8" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"852"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Intuition (LA)"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "Modern Solfeggio lists associate LA with intuition. This is a contemplative association, not a measured effect."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.09s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.15s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.21s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.27s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "46%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"LA · upper register"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"963"}
          data-name={"Divine (SI)"}
          data-tone-key={"963-divine-si-"}
          data-c1={"#c9a4f7"}
          data-c2={"#7a3fc0"}
          data-delay={"0"}
          style={{ "--c1": "#c9a4f7", "--c2": "#7a3fc0" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"963"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Divine (SI)"}</h3>
              <span className={"tag"}>{"Solfeggio"}</span>
            </div>
          </div>
          <p>
            {
              "Modern lists give SI spiritual meanings such as unity. The tone itself has no established medical or spiritual effect."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.18s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "76%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"SI · high register"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"432"}
          data-name={"Nature Tuning"}
          data-tone-key={"432-nature-tuning"}
          data-c1={"#8ee4d6"}
          data-c2={"#3d9c94"}
          data-delay={"70"}
          style={{ "--c1": "#8ee4d6", "--c2": "#3d9c94" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"432"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Nature Tuning"}</h3>
            </div>
          </div>
          <p>
            {
              "A reference pitch used in some contemporary tuning practices. 432 Hz is not inherently more therapeutic than standard tuning."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.27s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "93%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Tuning reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"440"}
          data-name={"Standard Pitch"}
          data-tone-key={"440-standard-pitch"}
          data-c1={"#c9d2e4"}
          data-c2={"#6c7893"}
          data-delay={"140"}
          style={{ "--c1": "#c9d2e4", "--c2": "#6c7893" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"440"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Standard Pitch"}</h3>
            </div>
          </div>
          <p>
            {
              "The modern concert pitch (A4). Useful as a reference and for tuning your instruments."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.36s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "92%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Reference · tuning"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"40"}
          data-name={"Deep Delta"}
          data-tone-key={"40-deep-delta"}
          data-c1={"#6f7fd6"}
          data-c2={"#2c356e"}
          data-delay={"210"}
          style={{ "--c1": "#6f7fd6", "--c2": "#2c356e" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"40"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Deep Delta"}</h3>
            </div>
          </div>
          <p>
            {
              "A low sine tone. Whether it is audible depends on your speakers or headphones."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.45s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.59s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.65s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.71s", height: "72%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Low · ambient"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"96"}
          data-name={"Low Theta"}
          data-tone-key={"96-low-theta"}
          data-c1={"#7f8ee0"}
          data-c2={"#3a3f8f"}
          data-delay={"0"}
          style={{ "--c1": "#7f8ee0", "--c2": "#3a3f8f" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"96"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Low Theta"}</h3>
            </div>
          </div>
          <p>
            {
              "A low sine tone for listening or sound-design experiments; it does not reproduce a brainwave state."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.54s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.68s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.74s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.80s", height: "40%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Low · ambient"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"136.1"}
          data-name={"Om / Earth"}
          data-tone-key={"136.1-om-earth"}
          data-c1={"#d8c48a"}
          data-c2={"#8a6d2f"}
          data-delay={"70"}
          style={{ "--c1": "#d8c48a", "--c2": "#8a6d2f" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"136.1"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Om / Earth"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch used in some “Om” tuning systems. Its connection to Earth cycles is a symbolic calculation."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.00s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.06s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.12s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.18s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "79%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "46%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "40%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "55%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Om · tuning reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"194.18"}
          data-name={"Earth Day"}
          data-tone-key={"194.18-earth-day"}
          data-c1={"#cdbf94"}
          data-c2={"#7c6a3c"}
          data-delay={"140"}
          style={{ "--c1": "#cdbf94", "--c2": "#7c6a3c" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"194.18"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Earth Day"}</h3>
            </div>
          </div>
          <p>
            {
              "A low drone included in some planetary-tone systems; the planetary association is symbolic, not a medical measurement."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.09s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.15s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.21s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.27s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "79%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "46%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "40%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "55%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "83%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"210.42"}
          data-name={"Synodic Moon"}
          data-tone-key={"210.42-synodic-moon"}
          data-c1={"#b7b4cf"}
          data-c2={"#5c587a"}
          data-delay={"210"}
          style={{ "--c1": "#b7b4cf", "--c2": "#5c587a" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"210.42"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Synodic Moon"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch listed in some lunar tuning systems. Use it as a musical reference, if you enjoy its sound."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.18s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "79%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "40%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "55%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "83%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "95%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Lunar · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"315.5"}
          data-name={"Mercury"}
          data-tone-key={"315.5-mercury"}
          data-c1={"#9fc4e8"}
          data-c2={"#3f6f9e"}
          data-delay={"0"}
          style={{ "--c1": "#9fc4e8", "--c2": "#3f6f9e" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"315.5"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Mercury"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch included in some planetary-tone systems. The planetary label is a listening tradition, not a proven effect."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.27s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "79%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "40%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "55%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "83%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "88%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"422.5"}
          data-name={"Venus"}
          data-tone-key={"422.5-venus"}
          data-c1={"#f0b7c9"}
          data-c2={"#a75f79"}
          data-delay={"70"}
          style={{ "--c1": "#f0b7c9", "--c2": "#a75f79" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"422.5"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Venus"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch included in some Venus tuning systems. Listen as a musical tone; no specific effect is established."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.36s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "79%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "40%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "55%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "83%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "88%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "63%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"693"}
          data-name={"Mars"}
          data-tone-key={"693-mars"}
          data-c1={"#e88a6a"}
          data-c2={"#9c3c25"}
          data-delay={"140"}
          style={{ "--c1": "#e88a6a", "--c2": "#9c3c25" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"693"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Mars"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch included in some Mars tuning systems. Listen as a musical tone; no specific effect is established."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.45s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "79%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "40%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "55%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "83%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.59s", height: "88%" }}></i>
            <i style={{ animationDelay: "-1.65s", height: "63%" }}></i>
            <i style={{ animationDelay: "-1.71s", height: "31%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"111"}
          data-name={"Low Drone"}
          data-tone-key={"111-low-drone"}
          data-c1={"#8fe6c6"}
          data-c2={"#2f8f72"}
          data-delay={"210"}
          style={{ "--c1": "#8fe6c6", "--c2": "#2f8f72" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"111"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Low Drone"}</h3>
            </div>
          </div>
          <p>
            {
              "A low synthesized tone for a simple listening or sound-design experiment."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.54s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "92%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "72%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "40%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "55%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "83%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "88%" }}></i>
            <i style={{ animationDelay: "-1.68s", height: "63%" }}></i>
            <i style={{ animationDelay: "-1.74s", height: "31%" }}></i>
            <i style={{ animationDelay: "-1.80s", height: "64%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Low · ambient"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
      </div>
      <div className={"caution reveal"}>
        <svg viewBox={"0 0 24 24"} className={"ico"}>
          <use href={"#i-alert"}></use>
        </svg>
        <p>
          <strong style={{ fontWeight: "500" }}>{"A note on claims."}</strong>
          {
            " These tones are for listening. Solfeggio and chakra meanings are cultural or spiritual associations, not established medical effects. Keep the volume low, stop if uncomfortable, and never replace medical care with sound."
          }
        </p>
      </div>
    </section>
  );
}

function FrequenciesSolfeggio() {
  return (
    <section className={"section"} id={"solfeggio"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" The nine"}
        </p>
        <h2 className={"section__title reveal"}>
          {"The "}
          <em>{"Solfeggio"}</em>
          {" scale"}
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Modern Solfeggio lists pair nine tones with symbolic labels. Their historical links and claimed wellness effects are debated; no specific healing effect is established."
          }
        </p>
      </div>
      <div
        className={"chakra-spectrum"}
        style={{ maxWidth: "none" }}
        aria-hidden={"true"}
      >
        <i style={{ background: "linear-gradient(90deg,#7de3c9,#3f9f8f)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#8fe0b8,#4a9c74)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#f0b07a,#c25a3f)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#f2a86a,#c7682e)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#7fe9c0,#2f9d78)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#f5b3d0,#c05788)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#9fd6f5,#3f82b8)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#a9a8f5,#5148b8)" }}></i>
        <i style={{ background: "linear-gradient(90deg,#c9a4f7,#7a3fc0)" }}></i>
      </div>
      <div className={"ritual__steps mt-l"}>
        <div className={"step reveal"} data-delay={"0"}>
          <div className={"step__num"}>{"174"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Foundation"}</h3>
          <p>
            {
              "A low, steady sine tone often used as a grounding drone. Choose it for the sound, not a promised physical effect."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"60"}>
          <div className={"step__num"}>{"285"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Restoration"}</h3>
          <p>
            {
              "A soft low-mid tone for quiet listening. Claims that it repairs tissue are not established medical effects."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"120"}>
          <div className={"step__num"}>{"396"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Liberation (UT)"}</h3>
          <p>
            {
              "Modern Solfeggio lists associate UT with “liberation.” This is a symbolic tradition, not a proven emotional effect."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"180"}>
          <div className={"step__num"}>{"417"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Change (RE)"}</h3>
          <p>
            {
              "Modern Solfeggio lists associate RE with change. Treat the meaning as a reflection prompt, not a promised outcome."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"240"}>
          <div className={"step__num"}>{"528"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Miracles (MI)"}</h3>
          <p>
            {
              "Often nicknamed “Miracles” in modern Solfeggio lists. DNA-repair claims are unsupported; this is simply a synthesized tone."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"300"}>
          <div className={"step__num"}>{"639"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Connection (FA)"}</h3>
          <p>
            {
              "Modern Solfeggio lists associate FA with connection. The label is symbolic and does not promise relationship effects."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"360"}>
          <div className={"step__num"}>{"741"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Expression (SOL)"}</h3>
          <p>
            {
              "Modern Solfeggio lists associate SOL with expression. Listen for its pitch and texture; it does not detoxify the body."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"420"}>
          <div className={"step__num"}>{"852"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Intuition (LA)"}</h3>
          <p>
            {
              "Modern Solfeggio lists associate LA with intuition. This is a contemplative association, not a measured effect."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"480"}>
          <div className={"step__num"}>{"963"}</div>
          <h3 style={{ fontSize: "1.3rem" }}>{"Divine (SI)"}</h3>
          <p>
            {
              "Modern lists give SI spiritual meanings such as unity. The tone itself has no established medical or spiritual effect."
            }
          </p>
        </div>
      </div>
    </section>
  );
}

function FrequenciesOther() {
  return (
    <section className={"section"} id={"other"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Beyond the scale"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Planetary & "}
          <em>{"ambient"}</em>
          {" tones"}
        </h2>
        <p className={"section__lead reveal"}>
          {
            "A set of listening references from contemporary tuning systems, alongside standard concert pitch."
          }
        </p>
      </div>
      <div className={"freq-grid"}>
        <article
          className={"freq reveal"}
          data-hz={"432"}
          data-name={"Nature Tuning"}
          data-tone-key={"432-nature-tuning"}
          data-c1={"#8ee4d6"}
          data-c2={"#3d9c94"}
          data-delay={"0"}
          style={{ "--c1": "#8ee4d6", "--c2": "#3d9c94" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"432"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Nature Tuning"}</h3>
            </div>
          </div>
          <p>
            {
              "A reference pitch used in some contemporary tuning practices. 432 Hz is not inherently more therapeutic than standard tuning."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.09s", height: "64%" }}></i>
            <i style={{ animationDelay: "-0.15s", height: "88%" }}></i>
            <i style={{ animationDelay: "-0.21s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.27s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "59%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Tuning reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"440"}
          data-name={"Standard Pitch"}
          data-tone-key={"440-standard-pitch"}
          data-c1={"#c9d2e4"}
          data-c2={"#6c7893"}
          data-delay={"70"}
          style={{ "--c1": "#c9d2e4", "--c2": "#6c7893" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"440"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Standard Pitch"}</h3>
            </div>
          </div>
          <p>
            {
              "The modern concert pitch (A4). Useful as a reference and for tuning your instruments."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.18s", height: "88%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "35%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Reference · tuning"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"40"}
          data-name={"Deep Delta"}
          data-tone-key={"40-deep-delta"}
          data-c1={"#6f7fd6"}
          data-c2={"#2c356e"}
          data-delay={"140"}
          style={{ "--c1": "#6f7fd6", "--c2": "#2c356e" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"40"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Deep Delta"}</h3>
            </div>
          </div>
          <p>
            {
              "A low sine tone. Whether it is audible depends on your speakers or headphones."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.27s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "68%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Low · ambient"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"96"}
          data-name={"Low Theta"}
          data-tone-key={"96-low-theta"}
          data-c1={"#7f8ee0"}
          data-c2={"#3a3f8f"}
          data-delay={"210"}
          style={{ "--c1": "#7f8ee0", "--c2": "#3a3f8f" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"96"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Low Theta"}</h3>
            </div>
          </div>
          <p>
            {
              "A low sine tone for listening or sound-design experiments; it does not reproduce a brainwave state."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.36s", height: "83%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "90%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Low · ambient"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"136.1"}
          data-name={"Om / Earth"}
          data-tone-key={"136.1-om-earth"}
          data-c1={"#d8c48a"}
          data-c2={"#8a6d2f"}
          data-delay={"0"}
          style={{ "--c1": "#d8c48a", "--c2": "#8a6d2f" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"136.1"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Om / Earth"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch used in some “Om” tuning systems. Its connection to Earth cycles is a symbolic calculation."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.45s", height: "55%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.59s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.65s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.71s", height: "94%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Om · tuning reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"194.18"}
          data-name={"Earth Day"}
          data-tone-key={"194.18-earth-day"}
          data-c1={"#cdbf94"}
          data-c2={"#7c6a3c"}
          data-delay={"70"}
          style={{ "--c1": "#cdbf94", "--c2": "#7c6a3c" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"194.18"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Earth Day"}</h3>
            </div>
          </div>
          <p>
            {
              "A low drone included in some planetary-tone systems; the planetary association is symbolic, not a medical measurement."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.54s", height: "40%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "80%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "60%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "86%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "95%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.68s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.74s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.80s", height: "79%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"210.42"}
          data-name={"Synodic Moon"}
          data-tone-key={"210.42-synodic-moon"}
          data-c1={"#b7b4cf"}
          data-c2={"#5c587a"}
          data-delay={"140"}
          style={{ "--c1": "#b7b4cf", "--c2": "#5c587a" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"210.42"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Synodic Moon"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch listed in some lunar tuning systems. Use it as a musical reference, if you enjoy its sound."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.00s", height: "72%" }}></i>
            <i style={{ animationDelay: "-0.06s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.12s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.18s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "50%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Lunar · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"315.5"}
          data-name={"Mercury"}
          data-tone-key={"315.5-mercury"}
          data-c1={"#9fc4e8"}
          data-c2={"#3f6f9e"}
          data-delay={"210"}
          style={{ "--c1": "#9fc4e8", "--c2": "#3f6f9e" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"315.5"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Mercury"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch included in some planetary-tone systems. The planetary label is a listening tradition, not a proven effect."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.09s", height: "92%" }}></i>
            <i style={{ animationDelay: "-0.15s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.21s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.27s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "59%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "46%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"422.5"}
          data-name={"Venus"}
          data-tone-key={"422.5-venus"}
          data-c1={"#f0b7c9"}
          data-c2={"#a75f79"}
          data-delay={"0"}
          style={{ "--c1": "#f0b7c9", "--c2": "#a75f79" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"422.5"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Venus"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch included in some Venus tuning systems. Listen as a musical tone; no specific effect is established."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.18s", height: "93%" }}></i>
            <i style={{ animationDelay: "-0.24s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.30s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.36s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "76%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"693"}
          data-name={"Mars"}
          data-tone-key={"693-mars"}
          data-c1={"#e88a6a"}
          data-c2={"#9c3c25"}
          data-delay={"70"}
          style={{ "--c1": "#e88a6a", "--c2": "#9c3c25" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"693"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Mars"}</h3>
            </div>
          </div>
          <p>
            {
              "A pitch included in some Mars tuning systems. Listen as a musical tone; no specific effect is established."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.27s", height: "76%" }}></i>
            <i style={{ animationDelay: "-0.33s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.39s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.45s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.51s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.57s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.63s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.69s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.75s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.81s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.87s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.93s", height: "85%" }}></i>
            <i style={{ animationDelay: "-0.99s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.05s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.11s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.17s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.23s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.29s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.35s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.41s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.47s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.53s", height: "93%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Planetary · reference"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
        <article
          className={"freq reveal"}
          data-hz={"111"}
          data-name={"Low Drone"}
          data-tone-key={"111-low-drone"}
          data-c1={"#8fe6c6"}
          data-c2={"#2f8f72"}
          data-delay={"140"}
          style={{ "--c1": "#8fe6c6", "--c2": "#2f8f72" }}
        >
          <div className={"freq__top"}>
            <div>
              <div className={"freq__hz"}>
                {"111"}
                <small>{" Hz"}</small>
              </div>
              <h3>{"Low Drone"}</h3>
            </div>
          </div>
          <p>
            {
              "A low synthesized tone for a simple listening or sound-design experiment."
            }
          </p>
          <div className={"freq__wave"} aria-hidden={"true"}>
            <i style={{ animationDelay: "-0.36s", height: "45%" }}></i>
            <i style={{ animationDelay: "-0.42s", height: "50%" }}></i>
            <i style={{ animationDelay: "-0.48s", height: "80%" }}></i>
            <i style={{ animationDelay: "-0.54s", height: "94%" }}></i>
            <i style={{ animationDelay: "-0.60s", height: "90%" }}></i>
            <i style={{ animationDelay: "-0.66s", height: "68%" }}></i>
            <i style={{ animationDelay: "-0.72s", height: "35%" }}></i>
            <i style={{ animationDelay: "-0.78s", height: "60%" }}></i>
            <i style={{ animationDelay: "-0.84s", height: "86%" }}></i>
            <i style={{ animationDelay: "-0.90s", height: "95%" }}></i>
            <i style={{ animationDelay: "-0.96s", height: "85%" }}></i>
            <i style={{ animationDelay: "-1.02s", height: "59%" }}></i>
            <i style={{ animationDelay: "-1.08s", height: "35%" }}></i>
            <i style={{ animationDelay: "-1.14s", height: "68%" }}></i>
            <i style={{ animationDelay: "-1.20s", height: "90%" }}></i>
            <i style={{ animationDelay: "-1.26s", height: "94%" }}></i>
            <i style={{ animationDelay: "-1.32s", height: "79%" }}></i>
            <i style={{ animationDelay: "-1.38s", height: "50%" }}></i>
            <i style={{ animationDelay: "-1.44s", height: "46%" }}></i>
            <i style={{ animationDelay: "-1.50s", height: "76%" }}></i>
            <i style={{ animationDelay: "-1.56s", height: "93%" }}></i>
            <i style={{ animationDelay: "-1.62s", height: "92%" }}></i>
          </div>
          <div className={"freq__foot"}>
            <span className={"freq__use"}>{"Low · ambient"}</span>
            <p className={"freq__status"} aria-live={"polite"}>
              {"Included in the listening sequence"}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

function FrequenciesSection6() {
  return (
    <section className={"cta"}>
      <div className={"cta__ring"} aria-hidden={"true"}></div>
      <div className={"cta__inner reveal"}>
        <svg viewBox={"0 0 48 48"} className={"cta__mark"}>
          <use href={"#logo-mark"}></use>
        </svg>
        <h2>
          {"Explore a "}
          <em>{"contemplative map."}</em>
        </h2>
        <p>
          {
            "Pair a traditional chakra association with a tone, set a timer, and see what you notice."
          }
        </p>
        <a href={"./chakras"} className={"btn btn--primary"}>
          <span>{"Begin chakra meditation"}</span>
          <span className={"btn__ripple"}></span>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-arrow"}></use>
          </svg>
        </a>
      </div>
    </section>
  );
}
