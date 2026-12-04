import React from "react";

export const pageData = {
  route: "/",
  title: "Sōma — Find Your Stillness",
  description:
    "A quiet collection of guided breathing, Surya Namaskar, contemplative sound, chakra meditation and a complete music library.",
  page: "home",
  scripts: [],
  hasFooter: true,
  upNext: [],
  chakras: [],
};

export default function HomePage() {
  return (
    <main id="top">
      <HomeSection1 />
      <div className={"marquee"} aria-hidden={"true"}>
        <div className={"marquee__track"}>
          <span>{"box breathing"}</span>
          <i>{"✦"}</i>
          <span>{"4–7–8"}</span>
          <i>{"✦"}</i>
          <span>{"4 : 6"}</span>
          <i>{"✦"}</i>
          <span>{"surya namaskar"}</span>
          <i>{"✦"}</i>
          <span>{"kapalbhati"}</span>
          <i>{"✦"}</i>
          <span>{"bhramari"}</span>
          <i>{"✦"}</i>
          <span>{"bhastrika"}</span>
          <i>{"✦"}</i>
          <span>{"528 hz"}</span>
          <i>{"✦"}</i>
          <span>{"chakras"}</span>
          <i>{"✦"}</i>
          <span>{"box breathing"}</span>
          <i>{"✦"}</i>
          <span>{"4–7–8"}</span>
          <i>{"✦"}</i>
          <span>{"4 : 6"}</span>
          <i>{"✦"}</i>
          <span>{"surya namaskar"}</span>
          <i>{"✦"}</i>
          <span>{"kapalbhati"}</span>
          <i>{"✦"}</i>
          <span>{"bhramari"}</span>
          <i>{"✦"}</i>
          <span>{"bhastrika"}</span>
          <i>{"✦"}</i>
          <span>{"528 hz"}</span>
          <i>{"✦"}</i>
          <span>{"chakras"}</span>
          <i>{"✦"}</i>
        </div>
      </div>
      <HomePaths />
      <HomeVoices />
      <HomeAbout />
    </main>
  );
}

function HomeSection1() {
  return (
    <section className={"hero"}>
      <div className={"hero__inner"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" A quieter place to pause\n      "}
        </p>
        <h1 className={"hero__title"}>
          <span className={"line"}>
            <span className={"reveal-mask"}>
              <span>{"Inhale."}</span>
            </span>
          </span>
          <span className={"line"}>
            <span className={"reveal-mask"}>
              <span>{"Exhale."}</span>
            </span>
          </span>
          <span className={"line accent"}>
            <span className={"reveal-mask"}>
              <span>{"Arrive."}</span>
            </span>
          </span>
        </h1>
        <p className={"hero__sub reveal"} data-delay={"260"}>
          {
            "\n        Sōma brings breathing, movement, contemplative sound and meditation into one calm place.\n        Choose a practice that feels right; take a minute or stay a little longer.\n      "
          }
        </p>
        <div className={"hero__actions reveal"} data-delay={"380"}>
          <a href={"./breathing"} className={"btn btn--primary"}>
            <span>{"Start breathing"}</span>
            <span className={"btn__ripple"}></span>
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-play"}></use>
            </svg>
          </a>
          <a href={"#paths"} className={"btn btn--glass"}>
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-lotus"}></use>
            </svg>
            <span>{"Explore the site"}</span>
          </a>
        </div>
        <div className={"hero__meta reveal"} data-delay={"520"}>
          <div className={"meta__item"}>
            <strong data-count={"8"} data-suffix={""}>
              {"0"}
            </strong>
            <span>{"breathing rhythms"}</span>
          </div>
          <div className={"meta__divider"}></div>
          <div className={"meta__item"}>
            <strong data-count={"108"} data-suffix={""}>
              {"0"}
            </strong>
            <span>{"music tracks"}</span>
          </div>
          <div className={"meta__divider"}></div>
          <div className={"meta__item"}>
            <strong data-count={"12"} data-suffix={""}>
              {"0"}
            </strong>
            <span>{"Surya steps"}</span>
          </div>
        </div>
      </div>
      <div className={"hero__visual"} aria-hidden={"true"}>
        <div className={"orbit"}>
          <div className={"orbit__ring orbit__ring--1"}></div>
          <div className={"orbit__ring orbit__ring--2"}></div>
          <div className={"orbit__ring orbit__ring--3"}></div>
          <div className={"orbit__dot orbit__dot--1"}></div>
          <div className={"orbit__dot orbit__dot--2"}></div>
          <div className={"orbit__dot orbit__dot--3"}></div>
        </div>
        <div className={"orb"}>
          <div className={"orb__glow"}></div>
          <div className={"orb__core"}></div>
          <div className={"orb__ring"}></div>
          <svg className={"orb__mark"} viewBox={"0 0 48 48"}>
            <use href={"#logo-mark"}></use>
          </svg>
        </div>
        <div className={"float-chip float-chip--a"}>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-wind"}></use>
          </svg>
          <div>
            <b>{"4–7–8"}</b>
            <small>{"Dr. Weil ritual"}</small>
          </div>
        </div>
        <div className={"float-chip float-chip--b"}>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-sun"}></use>
          </svg>
          <div>
            <b>{"Surya Namaskar"}</b>
            <small>{"12 steps"}</small>
          </div>
        </div>
        <div className={"float-chip float-chip--c"}>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-flame"}></use>
          </svg>
          <div>
            <b>{"7 chakras"}</b>
            <small>{"with timers"}</small>
          </div>
        </div>
      </div>
      <a
        href={"#paths"}
        className={"scroll-hint"}
        aria-label={"Scroll to explore"}
      >
        <span className={"scroll-hint__line"}></span>
        <span>{"scroll"}</span>
      </a>
    </section>
  );
}

function HomePaths() {
  return (
    <section className={"section"} id={"paths"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Six doors in"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Where would you like to "}
          <em>{"begin"}</em>
          {"?"}
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Every practice has its own room. Choose the one your body is asking for today."
          }
        </p>
      </div>
      <div className={"paths"}>
        <a
          href={"./breathing"}
          className={"path-card reveal"}
          style={{
            "--pc": "rgba(121,242,220,.3)",
            "--pc-h": "rgba(121,242,220,.85)",
            "--pcfg": "#79f2dc",
          }}
        >
          <span className={"path-card__icon"}>
            <svg viewBox={"0 0 24 24"}>
              <use href={"#i-wind"}></use>
            </svg>
          </span>
          <h3>{"Breathing"}</h3>
          <p>
            {
              "Simple 4–4, box 4·4·4·4, 4–7–8 and the 4:6 sleep breath, plus kapalbhati, bhramari and bhastrika."
            }
          </p>
          <span className={"path-card__more"}>
            {"Enter the studio "}
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-arrow"}></use>
            </svg>
          </span>
        </a>
        <a
          href={"./yoga"}
          className={"path-card reveal"}
          data-delay={"90"}
          style={{
            "--pc": "rgba(247,232,196,.28)",
            "--pc-h": "rgba(247,232,196,.8)",
            "--pcfg": "#f7e8c4",
          }}
        >
          <span className={"path-card__icon"}>
            <svg viewBox={"0 0 24 24"}>
              <use href={"#i-sun"}></use>
            </svg>
          </span>
          <h3>{"Yoga"}</h3>
          <p>
            {
              "Surya Namaskar — all twelve steps with their Sanskrit names, breathing cues and mantras, plus a guided video."
            }
          </p>
          <span className={"path-card__more"}>
            {"Explore the practice "}
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-arrow"}></use>
            </svg>
          </span>
        </a>
        <a
          href={"./frequencies"}
          className={"path-card reveal"}
          data-delay={"180"}
          style={{
            "--pc": "rgba(139,123,247,.32)",
            "--pc-h": "rgba(139,123,247,.9)",
            "--pcfg": "#b4a6ff",
          }}
        >
          <span className={"path-card__icon"}>
            <svg viewBox={"0 0 24 24"}>
              <use href={"#i-wave"}></use>
            </svg>
          </span>
          <h3>{"Frequencies"}</h3>
          <p>
            {
              "Solfeggio-inspired and planetary tones, generated live in your browser. Choose one and listen at a comfortable volume."
            }
          </p>
          <span className={"path-card__more"}>
            {"Tune in "}
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-arrow"}></use>
            </svg>
          </span>
        </a>
        <a
          href={"./chakras"}
          className={"path-card reveal"}
          data-delay={"270"}
          style={{
            "--pc": "rgba(247,169,201,.28)",
            "--pc-h": "rgba(247,169,201,.85)",
            "--pcfg": "#f7a9c9",
          }}
        >
          <span className={"path-card__icon"}>
            <svg viewBox={"0 0 24 24"}>
              <use href={"#i-flame"}></use>
            </svg>
          </span>
          <h3>{"Chakras"}</h3>
          <p>
            {
              "Seven centres, seven colours, seven frequencies — each with its own tone and a meditation timer you set yourself."
            }
          </p>
          <span className={"path-card__more"}>
            {"Open the chakras "}
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-arrow"}></use>
            </svg>
          </span>
        </a>
        <a
          href={"./music"}
          className={"path-card reveal"}
          data-delay={"0"}
          style={{
            "--pc": "rgba(196,168,247,.3)",
            "--pc-h": "rgba(196,168,247,.9)",
            "--pcfg": "#d3c4ff",
          }}
        >
          <span className={"path-card__icon"}>
            <svg viewBox={"0 0 24 24"}>
              <use href={"#i-music"}></use>
            </svg>
          </span>
          <h3>{"Music"}</h3>
          <p>
            {
              "Chants, devotional songs, guided meditations and ambient tracks from YouTube, gathered in one browsable library."
            }
          </p>
          <span className={"path-card__more"}>
            {"Press play "}
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-arrow"}></use>
            </svg>
          </span>
        </a>
        <a
          href={"./journey"}
          className={"path-card reveal"}
          data-delay={"90"}
          style={{
            "--pc": "rgba(121,242,220,.26)",
            "--pc-h": "rgba(121,242,220,.85)",
            "--pcfg": "#79f2dc",
          }}
        >
          <span className={"path-card__icon"}>
            <svg viewBox={"0 0 24 24"}>
              <use href={"#i-heart"}></use>
            </svg>
          </span>
          <h3>{"Journey"}</h3>
          <p>
            {
              "A private record of guided practice and audio playback, saved on this device—not shared with the site."
            }
          </p>
          <span className={"path-card__more"}>
            {"See your progress "}
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-arrow"}></use>
            </svg>
          </span>
        </a>
      </div>
      <div className={"chakra-spectrum"} aria-hidden={"true"}>
        <i style={{ background: "#ef4b4b" }}></i>
        <i style={{ background: "#f29a3d" }}></i>
        <i style={{ background: "#f5d34a" }}></i>
        <i style={{ background: "#66c96b" }}></i>
        <i style={{ background: "#4aa3f0" }}></i>
        <i style={{ background: "#7d6bf0" }}></i>
        <i style={{ background: "#b978f2" }}></i>
      </div>
    </section>
  );
}

function HomeVoices() {
  return (
    <section className={"section voices"} id={"voices"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" A gentler approach"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Practice, at "}
          <em>{"your pace"}</em>
        </h2>
      </div>
      <div className={"voices__grid"}>
        <article className={"card reveal"}>
          <h3>{"Start small"}</h3>
          <p>
            {
              "One comfortable breath is a beginning. There is no minimum session length to earn a sense of progress."
            }
          </p>
        </article>
        <article className={"card reveal"} data-delay={"100"}>
          <h3>{"Stay in control"}</h3>
          <p>
            {
              "Pause, change the pace or stop whenever you want. The tools are here to support your choices, not make them for you."
            }
          </p>
        </article>
        <article className={"card reveal"} data-delay={"200"}>
          <h3>{"Keep your record private"}</h3>
          <p>
            {
              "Journey totals are stored in this browser on this device. They describe time logged, not a medical outcome or proven benefit."
            }
          </p>
        </article>
      </div>
    </section>
  );
}

function HomeAbout() {
  return (
    <section className={"cta"} id={"about"}>
      <div className={"cta__ring"} aria-hidden={"true"}></div>
      <div className={"cta__inner reveal"}>
        <svg viewBox={"0 0 48 48"} className={"cta__mark"}>
          <use href={"#logo-mark"}></use>
        </svg>
        <h2>
          {"Your next breath"}
          <br />
          <em>{"can be a softer one."}</em>
        </h2>
        <p>
          {"Free to use, with no streak pressure. Begin with one easy breath."}
        </p>
        <a href={"./breathing"} className={"btn btn--primary"}>
          <span>{"Begin now"}</span>
          <span className={"btn__ripple"}></span>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-arrow"}></use>
          </svg>
        </a>
      </div>
    </section>
  );
}
