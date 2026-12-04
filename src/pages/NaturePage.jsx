import React from "react";

export const pageData = {
  route: "/nature",
  title: "Nature Sounds — Sōma",
  description:
    "Layer eight browser-generated nature and ambient soundscapes: soft rain, ocean, forest, singing bowl, wind, stream, night and hearth.",
  page: "nature",
  scripts: ["assets/js/sounds.js"],
  hasFooter: true,
  upNext: [],
  chakras: [],
};

export default function NaturePage() {
  return (
    <main id="top">
      <NatureHero />
      <NatureSoundscapes />
    </main>
  );
}

function NatureHero() {
  return (
    <section className={"page-hero"}>
      <div>
        <p className={"breadcrumb reveal"}>
          <a href={"./"}>{"Home"}</a>
          <span>{"/"}</span>
          {"Nature sounds"}
        </p>
        <h1 className={"page-hero__title reveal"} data-delay={"80"}>
          {"A quieter kind of "}
          <em>{"sound."}</em>
        </h1>
        <p className={"page-hero__lead reveal"} data-delay={"160"}>
          {
            "\n        Rain, water, wind and warm tones, made live in your browser. Play one or layer several;\n        each sound has its own switch, and Stop all clears the whole mix. Playback can continue\n        while Chrome is minimized as long as this page stays open; power-saving may still pause it.\n      "
          }
        </p>
      </div>
      <div className={"page-hero__aside"}>
        <div className={"stat-pill reveal"} data-delay={"220"}>
          <span>{"Soundscapes"}</span>
          <b>{"8"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"300"}>
          <span>{"Mix"}</span>
          <b>{"your layers"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"380"}>
          <span>{"Made in"}</span>
          <b>{"your browser"}</b>
        </div>
      </div>
    </section>
  );
}

function NatureSoundscapes() {
  return (
    <section className={"section sounds"} id={"soundscapes"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" The sound garden"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Choose a "}
          <em>{"landscape"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "These are synthesized sound textures, not field recordings. Layer a few, adjust your device volume, and keep the mix gentle."
          }
        </p>
      </div>
      <div className={"sounds__status reveal"}>
        <span className={"status__dot"} id={"audioDot"}></span>
        <p id={"audioStatus"} aria-live={"polite"}>
          {"Choose a soundscape to begin."}
        </p>
        <button
          className={"btn btn--text"}
          id={"audioStop"}
          type={"button"}
          disabled
        >
          {"Stop all sounds"}
        </button>
      </div>
      <div className={"sounds__grid"}>
        <article
          className={"sound-card reveal"}
          data-sound={"rain"}
          data-delay={"0"}
        >
          <div className={"sound-card__art art--rain"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <g className={"rain-lines"}>
                <line x1={"30"} y1={"10"} x2={"22"} y2={"40"}></line>
                <line x1={"60"} y1={"0"} x2={"52"} y2={"30"}></line>
                <line x1={"92"} y1={"14"} x2={"84"} y2={"44"}></line>
                <line x1={"124"} y1={"4"} x2={"116"} y2={"34"}></line>
                <line x1={"156"} y1={"16"} x2={"148"} y2={"46"}></line>
                <line x1={"44"} y1={"60"} x2={"36"} y2={"90"}></line>
                <line x1={"108"} y1={"56"} x2={"100"} y2={"86"}></line>
                <line x1={"170"} y1={"62"} x2={"162"} y2={"92"}></line>
              </g>
              <circle cx={"100"} cy={"52"} r={"26"} fill={"none"}></circle>
              <circle
                cx={"100"}
                cy={"52"}
                r={"36"}
                fill={"none"}
                opacity={".5"}
              ></circle>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Soft Rain"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Soft Rain"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>
            {"Window rain, distant and warm — the sound of thinking nothing."}
          </p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
        <article
          className={"sound-card reveal"}
          data-sound={"ocean"}
          data-delay={"70"}
        >
          <div className={"sound-card__art art--ocean"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <path
                className={"wave w1"}
                d={"M0 90c25-18 45-18 70 0s45 18 70 0 45-18 60 0"}
              ></path>
              <path
                className={"wave w2"}
                d={"M0 105c25-18 45-18 70 0s45 18 70 0 45-18 60 0"}
              ></path>
              <path
                className={"wave w3"}
                d={"M0 120c25-18 45-18 70 0s45 18 70 0 45-18 60 0"}
              ></path>
              <circle cx={"150"} cy={"34"} r={"14"} className={"sun"}></circle>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Ocean Breath"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Ocean Breath"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>
            {"Slow swells rolling in and out, forever, indifferent and kind."}
          </p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
        <article
          className={"sound-card reveal"}
          data-sound={"forest"}
          data-delay={"140"}
        >
          <div className={"sound-card__art art--forest"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <g className={"trees"}>
                <path d={"M40 120 60 60l20 60Z"}></path>
                <path d={"M70 120 96 40l26 80Z"}></path>
                <path d={"M120 120 142 66l22 54Z"}></path>
                <path d={"M0 120 18 76l18 44Z"}></path>
              </g>
              <circle
                cx={"150"}
                cy={"30"}
                r={"3"}
                className={"firefly"}
              ></circle>
              <circle
                cx={"36"}
                cy={"40"}
                r={"2"}
                className={"firefly"}
              ></circle>
              <circle
                cx={"108"}
                cy={"26"}
                r={"2.5"}
                className={"firefly"}
              ></circle>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Deep Forest"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Deep Forest"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>
            {"Leaves, wind and the occasional bird. Breathe like the trees do."}
          </p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
        <article
          className={"sound-card reveal"}
          data-sound={"singing-bowl"}
          data-delay={"210"}
        >
          <div className={"sound-card__art art--bowl"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <path d={"M60 74a40 40 0 0 0 80 0Z"} className={"bowl"}></path>
              <path d={"M52 74h96"} className={"bowl-lip"}></path>
              <g className={"ripples"}>
                <ellipse cx={"100"} cy={"54"} rx={"34"} ry={"7"}></ellipse>
                <ellipse
                  cx={"100"}
                  cy={"44"}
                  rx={"50"}
                  ry={"10"}
                  opacity={".6"}
                ></ellipse>
                <ellipse
                  cx={"100"}
                  cy={"32"}
                  rx={"66"}
                  ry={"13"}
                  opacity={".3"}
                ></ellipse>
              </g>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Singing Bowl"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Singing Bowl"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>
            {"Harmonic drones, slowly layered. Let the overtones wash through."}
          </p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
        <article
          className={"sound-card reveal"}
          data-sound={"wind"}
          data-delay={"0"}
        >
          <div className={"sound-card__art art--wind"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <path d={"M28 52h105c18 0 20-22 4-22-7 0-11 4-13 9"}></path>
              <path d={"M20 74h143c20 0 21 24 3 24-7 0-11-4-13-9"}></path>
              <path d={"M47 98h68"}></path>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Mountain Wind"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Mountain Wind"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>{"A low, passing gust with a little high-air shimmer."}</p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
        <article
          className={"sound-card reveal"}
          data-sound={"stream"}
          data-delay={"70"}
        >
          <div className={"sound-card__art art--stream"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <path d={"M0 72c28-24 48 24 76 0s48 24 76 0 35-8 48 0"}></path>
              <path d={"M0 95c28-24 48 24 76 0s48 24 76 0 35-8 48 0"}></path>
              <circle cx={"58"} cy={"50"} r={"4"}></circle>
              <circle cx={"132"} cy={"54"} r={"3"}></circle>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Forest Stream"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Forest Stream"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>{"A clear, bubbling current moving over stones in the shade."}</p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
        <article
          className={"sound-card reveal"}
          data-sound={"night"}
          data-delay={"140"}
        >
          <div className={"sound-card__art art--night"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <path d={"M128 25a34 34 0 1 0 31 52 28 28 0 0 1-31-52Z"}></path>
              <circle cx={"50"} cy={"42"} r={"2"}></circle>
              <circle cx={"83"} cy={"28"} r={"2.5"}></circle>
              <circle cx={"41"} cy={"94"} r={"2"}></circle>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Night Crickets"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Night Crickets"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>{"A soft evening hush, dotted with small, distant chirps."}</p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
        <article
          className={"sound-card reveal"}
          data-sound={"fire"}
          data-delay={"210"}
        >
          <div className={"sound-card__art art--fire"}>
            <svg viewBox={"0 0 200 140"} aria-hidden={"true"}>
              <path
                d={
                  "M100 112c-27 0-39-20-25-40 4 13 12 16 13 20 9-17 4-34 25-53-3 22 17 26 15 49-1 14-12 24-28 24Z"
                }
              ></path>
              <path
                d={
                  "M100 108c-11 0-16-9-10-19 2 6 6 8 8 11 3-8 3-13 10-19 0 12 8 14 7 20-1 4-6 7-15 7Z"
                }
              ></path>
            </svg>
          </div>
          <div className={"sound-card__top"}>
            <h3>{"Hearthside"}</h3>
            <button
              className={"toggle"}
              type={"button"}
              aria-label={"Toggle Hearthside"}
              aria-pressed={"false"}
            >
              <span></span>
            </button>
          </div>
          <p>{"A quiet, low fire bed with occasional gentle crackles."}</p>
          <div className={"sound-card__eq"} aria-hidden={"true"}>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
        </article>
      </div>
    </section>
  );
}
