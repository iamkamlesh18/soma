import React from "react";

export const pageData = {
  route: "/chakras",
  title: "Chakra Meditation — Sōma",
  description:
    "Explore a traditional seven-chakra meditation map with colour, yantra-inspired art, associated tones and a timer from 2 to 30 minutes.",
  page: "chakras",
  scripts: ["assets/js/chakra.js"],
  hasFooter: true,
  upNext: [],
  chakras: [
    {
      key: "root",
      n: 1,
      name: "Muladhara",
      en: "Root Chakra",
      color: "#ef4b4b",
      dark: "#7d1d1d",
      petals: 4,
      element: "Earth",
      sense: "Smell",
      freq: 396,
      note: "C",
      seed: "लं",
      body: "The base of the spine. Safety, survival, belonging and the feeling of being held by the ground.",
      imbalance: "Fear, scarcity, restlessness",
      balanced: "Grounded, secure, steady",
      glyph: "Lam",
      region: "Base of spine",
    },
    {
      key: "sacral",
      n: 2,
      name: "Svadhisthana",
      en: "Sacral Chakra",
      color: "#f29a3d",
      dark: "#8a4b0c",
      petals: 6,
      element: "Water",
      sense: "Taste",
      freq: 417,
      note: "D",
      seed: "वं",
      body: "Just below the navel. Pleasure, creativity, emotion and the freedom to feel and to flow.",
      imbalance: "Numbness, guilt, rigidity",
      balanced: "Creative, sensual, at ease",
      glyph: "Vam",
      region: "Below the navel",
    },
    {
      key: "solar",
      n: 3,
      name: "Manipura",
      en: "Solar Plexus",
      color: "#f5d34a",
      dark: "#8a6f0c",
      petals: 10,
      element: "Fire",
      sense: "Sight",
      freq: 528,
      note: "E",
      seed: "रं",
      body: "Above the navel. Willpower, confidence, digestion of food and of life itself.",
      imbalance: "Shame, people-pleasing, burnout",
      balanced: "Confident, purposeful, warm",
      glyph: "Ram",
      region: "Upper abdomen",
    },
    {
      key: "heart",
      n: 4,
      name: "Anahata",
      en: "Heart Chakra",
      color: "#66c96b",
      dark: "#2a6e2e",
      petals: 12,
      element: "Air",
      sense: "Touch",
      freq: 639,
      note: "F",
      seed: "यं",
      body: "The centre of the chest. Love, compassion, connection — the bridge between the lower and upper centres.",
      imbalance: "Grief, jealousy, walls",
      balanced: "Loving, forgiving, open",
      glyph: "Yam",
      region: "Heart",
    },
    {
      key: "throat",
      n: 5,
      name: "Vishuddha",
      en: "Throat Chakra",
      color: "#4aa3f0",
      dark: "#1b5285",
      petals: 16,
      element: "Ether",
      sense: "Hearing",
      freq: 741,
      note: "G",
      seed: "हं",
      body: "The throat. Truth, expression, speaking what is real and listening with the same care.",
      imbalance: "Silence, lies, fear of speaking",
      balanced: "Honest, articulate, listened to",
      glyph: "Ham",
      region: "Throat",
    },
    {
      key: "thirdEye",
      n: 6,
      name: "Ajna",
      en: "Third Eye",
      color: "#7d6bf0",
      dark: "#332a8f",
      petals: 2,
      element: "Light",
      sense: "Intuition",
      freq: 852,
      note: "A",
      seed: "ॐ",
      body: "Between the eyebrows. Insight, imagination, the quiet knowing that arrives before thinking does.",
      imbalance: "Overthinking, fog, denial",
      balanced: "Clear, intuitive, imaginative",
      glyph: "Om",
      region: "Brow",
    },
    {
      key: "crown",
      n: 7,
      name: "Sahasrara",
      en: "Crown Chakra",
      color: "#b978f2",
      dark: "#5a2a8f",
      petals: 1000,
      element: "Thought",
      sense: "Unity",
      freq: 963,
      note: "B",
      seed: "ॐ",
      body: "Above the crown of the head. Oneness, connection to something larger, pure consciousness.",
      imbalance: "Disconnection, spiritual bypassing",
      balanced: "Peaceful, expansive, connected",
      glyph: "Silence",
      region: "Crown of head",
    },
  ],
};

export default function ChakrasPage() {
  return (
    <main id="top">
      <ChakrasHero />
      <ChakrasSubnav />
      <ChakrasMeditate />
      <ChakrasMap />
      <ChakrasHow />
      <ChakrasSection6 />
    </main>
  );
}

function ChakrasHero() {
  return (
    <section className={"page-hero"} style={{ "--cc": "#ef4b4b" }}>
      <div>
        <p className={"breadcrumb reveal"}>
          <a href={"./"}>{"Home"}</a>
          <span>{"/"}</span>
          {"Chakras"}
        </p>
        <h1 className={"page-hero__title reveal"} data-delay={"80"}>
          {"Seven centres,"}
          <br />
          <em>{"seven colours."}</em>
        </h1>
        <p className={"page-hero__lead reveal"} data-delay={"160"}>
          {
            "\n        Explore seven chakra centres as a contemplative tradition—not medical anatomy.\n        Choose a colour, hear an associated tone and set a timer for a comfortable length.\n      "
          }
        </p>
      </div>
      <div className={"page-hero__aside"}>
        <div className={"stat-pill reveal"} data-delay={"220"}>
          <span>{"Centres"}</span>
          <b>{"7"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"300"}>
          <span>{"Frequency range"}</span>
          <b>{"396–963 Hz"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"380"}>
          <span>{"Timer"}</span>
          <b>{"2–30 min"}</b>
        </div>
      </div>
    </section>
  );
}

function ChakrasSubnav() {
  return (
    <nav className={"subnav"} aria-label={"Chakra sections"}>
      <a href={"#meditate"} className={"is-current"}>
        {"Chakra meditation"}
      </a>
      <a href={"#map"}>{"Colour map"}</a>
      <a href={"#how"}>{"How to practise"}</a>
      <a href={"./frequencies"}>{"All frequencies →"}</a>
    </nav>
  );
}

function ChakrasMeditate() {
  return (
    <section className={"section"} id={"meditate"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Chakra meditation"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Sit with a "}
          <em>{"colour"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Choose a centre from the list. Set your minutes and begin; the tone and timer run together."
          }
        </p>
      </div>
      <div className={"chakra-layout"}>
        <div
          className={"chakra-list reveal"}
          role={"tablist"}
          aria-label={"Chakras"}
        >
          <button
            className={"chakra-item is-active"}
            role={"tab"}
            aria-selected={"true"}
            data-chakra={"root"}
            style={{ "--cc": "#ef4b4b" }}
          >
            <span className={"chakra-item__swatch"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <span className={"chakra-item__text"}>
              <b>{"Root Chakra"}</b>
              <small>{"1 · Muladhara"}</small>
            </span>
            <span className={"chakra-item__hz"}>
              {"396"}
              <small>{"Hz"}</small>
            </span>
          </button>
          <button
            className={"chakra-item"}
            role={"tab"}
            aria-selected={"false"}
            data-chakra={"sacral"}
            style={{ "--cc": "#f29a3d" }}
          >
            <span className={"chakra-item__swatch"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <span className={"chakra-item__text"}>
              <b>{"Sacral Chakra"}</b>
              <small>{"2 · Svadhisthana"}</small>
            </span>
            <span className={"chakra-item__hz"}>
              {"417"}
              <small>{"Hz"}</small>
            </span>
          </button>
          <button
            className={"chakra-item"}
            role={"tab"}
            aria-selected={"false"}
            data-chakra={"solar"}
            style={{ "--cc": "#f5d34a" }}
          >
            <span className={"chakra-item__swatch"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <span className={"chakra-item__text"}>
              <b>{"Solar Plexus"}</b>
              <small>{"3 · Manipura"}</small>
            </span>
            <span className={"chakra-item__hz"}>
              {"528"}
              <small>{"Hz"}</small>
            </span>
          </button>
          <button
            className={"chakra-item"}
            role={"tab"}
            aria-selected={"false"}
            data-chakra={"heart"}
            style={{ "--cc": "#66c96b" }}
          >
            <span className={"chakra-item__swatch"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <span className={"chakra-item__text"}>
              <b>{"Heart Chakra"}</b>
              <small>{"4 · Anahata"}</small>
            </span>
            <span className={"chakra-item__hz"}>
              {"639"}
              <small>{"Hz"}</small>
            </span>
          </button>
          <button
            className={"chakra-item"}
            role={"tab"}
            aria-selected={"false"}
            data-chakra={"throat"}
            style={{ "--cc": "#4aa3f0" }}
          >
            <span className={"chakra-item__swatch"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <span className={"chakra-item__text"}>
              <b>{"Throat Chakra"}</b>
              <small>{"5 · Vishuddha"}</small>
            </span>
            <span className={"chakra-item__hz"}>
              {"741"}
              <small>{"Hz"}</small>
            </span>
          </button>
          <button
            className={"chakra-item"}
            role={"tab"}
            aria-selected={"false"}
            data-chakra={"thirdEye"}
            style={{ "--cc": "#7d6bf0" }}
          >
            <span className={"chakra-item__swatch"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <span className={"chakra-item__text"}>
              <b>{"Third Eye"}</b>
              <small>{"6 · Ajna"}</small>
            </span>
            <span className={"chakra-item__hz"}>
              {"852"}
              <small>{"Hz"}</small>
            </span>
          </button>
          <button
            className={"chakra-item"}
            role={"tab"}
            aria-selected={"false"}
            data-chakra={"crown"}
            style={{ "--cc": "#b978f2" }}
          >
            <span className={"chakra-item__swatch"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <span className={"chakra-item__text"}>
              <b>{"Crown Chakra"}</b>
              <small>{"7 · Sahasrara"}</small>
            </span>
            <span className={"chakra-item__hz"}>
              {"963"}
              <small>{"Hz"}</small>
            </span>
          </button>
          <div className={"chakra-spectrum"} aria-hidden={"true"}>
            <i style={{ background: "#ef4b4b" }}></i>
            <i style={{ background: "#f29a3d" }}></i>
            <i style={{ background: "#f5d34a" }}></i>
            <i style={{ background: "#66c96b" }}></i>
            <i style={{ background: "#4aa3f0" }}></i>
            <i style={{ background: "#7d6bf0" }}></i>
            <i style={{ background: "#b978f2" }}></i>
          </div>
        </div>
        <div
          className={"chakra-stage reveal"}
          id={"chakraStage"}
          data-delay={"120"}
          style={{ "--cc": "#ef4b4b" }}
        >
          <div className={"chakra-stage__head"}>
            <div>
              <span className={"chakra-stage__sk"} id={"ckSk"}>
                {"Mūlādhāra · 1"}
              </span>
              <h3 className={"chakra-stage__title"} id={"ckTitle"}>
                {"Root "}
                <em>{"Chakra"}</em>
              </h3>
            </div>
            <span
              className={"tag"}
              id={"ckElement"}
              style={{
                color: "#ef4b4b",
                borderColor: "#ef4b4b55",
                background: "#ef4b4b1a",
              }}
            >
              {"Earth"}
            </span>
          </div>
          <div className={"chakra-stage__body"}>
            <div className={"chakra-art"} id={"ckArt"} aria-hidden={"true"}>
              <div className={"chakra-art__halo"}></div>
              <div className={"chakra-art__rings"}></div>
              <svg
                viewBox={"0 0 200 200"}
                role={"img"}
                aria-label={"Root Chakra yantra"}
              >
                <circle
                  className={"petal"}
                  cx={"100"}
                  cy={"100"}
                  r={"86"}
                  fill={"none"}
                  opacity={".35"}
                ></circle>
                <ellipse
                  className={"petal"}
                  cx={"158.00"}
                  cy={"100.00"}
                  rx={"11"}
                  ry={"20"}
                  transform={"rotate(90.0 158.00 100.00)"}
                ></ellipse>
                <ellipse
                  className={"petal"}
                  cx={"100.00"}
                  cy={"158.00"}
                  rx={"11"}
                  ry={"20"}
                  transform={"rotate(180.0 100.00 158.00)"}
                ></ellipse>
                <ellipse
                  className={"petal"}
                  cx={"42.00"}
                  cy={"100.00"}
                  rx={"11"}
                  ry={"20"}
                  transform={"rotate(270.0 42.00 100.00)"}
                ></ellipse>
                <ellipse
                  className={"petal"}
                  cx={"100.00"}
                  cy={"42.00"}
                  rx={"11"}
                  ry={"20"}
                  transform={"rotate(360.0 100.00 42.00)"}
                ></ellipse>
                <circle
                  className={"petal"}
                  cx={"100"}
                  cy={"100"}
                  r={"36"}
                  fill={"none"}
                ></circle>
                <path
                  className={"petal"}
                  d={"M100 62 118 132 82 132Z"}
                  fill={"none"}
                ></path>
                <path
                  className={"petal"}
                  d={"M100 138 82 68 118 68Z"}
                  fill={"none"}
                  opacity={".6"}
                ></path>
                <circle
                  className={"core"}
                  cx={"100"}
                  cy={"100"}
                  r={"26"}
                ></circle>
                <text
                  x={"100"}
                  y={"110"}
                  text-anchor={"middle"}
                  className={"glyph-text"}
                >
                  {"लं"}
                </text>
              </svg>
            </div>
            <div className={"chakra-facts"}>
              <p id={"ckBody"}>
                {
                  "The base of the spine. Safety, survival, belonging and the feeling of being held by the ground."
                }
              </p>
              <div className={"chakra-rows"}>
                <div className={"chakra-row"}>
                  <span>{"Frequency"}</span>
                  <b className={"hz"} id={"ckHz"}>
                    {"396 Hz"}
                  </b>
                </div>
                <div className={"chakra-row"}>
                  <span>{"Note · Seed"}</span>
                  <b id={"ckNote"}>{"C · Lam"}</b>
                </div>
                <div className={"chakra-row"}>
                  <span>{"Location"}</span>
                  <b id={"ckRegion"}>{"Base of spine"}</b>
                </div>
                <div className={"chakra-row"}>
                  <span>{"Traditional quality"}</span>
                  <b id={"ckBalanced"}>{"Grounded, secure, steady"}</b>
                </div>
                <div className={"chakra-row"}>
                  <span>{"Traditional contrast"}</span>
                  <b id={"ckImbalance"} style={{ opacity: ".75" }}>
                    {"Fear, scarcity, restlessness"}
                  </b>
                </div>
              </div>
            </div>
          </div>
          <div className={"chakra-timer"}>
            <div className={"chakra-timer__ring"}>
              <svg viewBox={"0 0 64 64"} aria-hidden={"true"}>
                <circle className={"trk"} cx={"32"} cy={"32"} r={"27"}></circle>
                <circle
                  className={"prg"}
                  id={"ckRing"}
                  cx={"32"}
                  cy={"32"}
                  r={"27"}
                ></circle>
              </svg>
            </div>
            <div>
              <div className={"chakra-timer__time"} id={"ckTime"}>
                {"05:00"}
              </div>
            </div>
            <div
              className={"chakra-timer__chips"}
              role={"group"}
              aria-label={"Timer length"}
            >
              <button className={"chip"} data-min={"2"}>
                {"2"}
              </button>
              <button className={"chip is-active"} data-min={"5"}>
                {"5"}
              </button>
              <button className={"chip"} data-min={"10"}>
                {"10"}
              </button>
              <button className={"chip"} data-min={"15"}>
                {"15"}
              </button>
              <button className={"chip"} data-min={"20"}>
                {"20"}
              </button>
              <button className={"chip"} data-min={"30"}>
                {"30"}
              </button>
            </div>
            <button className={"chakra-timer__go"} id={"ckGo"}>
              <svg viewBox={"0 0 24 24"} className={"ico"} id={"ckGoIcon"}>
                <use href={"#i-play"}></use>
              </svg>
              <span id={"ckGoLabel"}>{"Begin"}</span>
            </button>
          </div>
          <div className={"chakra-note"} id={"ckNoteLive"}>
            <span className={"dot-live"}></span>
            <span id={"ckLive"}>{"Tone off · timer idle"}</span>
            <button
              className={"btn btn--text"}
              id={"ckTone"}
              style={{ marginLeft: "auto" }}
            >
              {"Play tone only"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChakrasMap() {
  return (
    <section className={"section"} id={"map"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" The map"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Colour "}
          <em>{"map"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "A common seven-colour interpretation, from earth at the base to light at the crown."
          }
        </p>
      </div>
      <div className={"chakra-layout"} style={{ gridTemplateColumns: "1fr" }}>
        <div
          className={"ritual__steps"}
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}
        >
          <div
            className={"step reveal"}
            data-delay={"0"}
            style={{
              borderColor: "#b978f244",
              background: "linear-gradient(175deg,#b978f218,#b978f206)",
            }}
          >
            <div
              className={"step__num"}
              style={{ color: "#b978f2", opacity: ".5" }}
            >
              {"7"}
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 34% 30%,#fff9,transparent 46%),#b978f2",
                boxShadow: "0 0 24px -2px #b978f2",
                marginBottom: "18px",
              }}
            ></div>
            <h3 style={{ fontSize: "1.35rem" }}>{"Crown Chakra"}</h3>
            <p
              style={{
                color: "#b978f2",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                marginBottom: "6px",
              }}
            >
              {"Sahasrara"}
            </p>
            <p>
              <b style={{ fontWeight: "400" }}>{"963 Hz"}</b>
              {" · B · Thought"}
            </p>
          </div>
          <div
            className={"step reveal"}
            data-delay={"70"}
            style={{
              borderColor: "#7d6bf044",
              background: "linear-gradient(175deg,#7d6bf018,#7d6bf006)",
            }}
          >
            <div
              className={"step__num"}
              style={{ color: "#7d6bf0", opacity: ".5" }}
            >
              {"6"}
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 34% 30%,#fff9,transparent 46%),#7d6bf0",
                boxShadow: "0 0 24px -2px #7d6bf0",
                marginBottom: "18px",
              }}
            ></div>
            <h3 style={{ fontSize: "1.35rem" }}>{"Third Eye"}</h3>
            <p
              style={{
                color: "#7d6bf0",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                marginBottom: "6px",
              }}
            >
              {"Ajna"}
            </p>
            <p>
              <b style={{ fontWeight: "400" }}>{"852 Hz"}</b>
              {" · A · Light"}
            </p>
          </div>
          <div
            className={"step reveal"}
            data-delay={"140"}
            style={{
              borderColor: "#4aa3f044",
              background: "linear-gradient(175deg,#4aa3f018,#4aa3f006)",
            }}
          >
            <div
              className={"step__num"}
              style={{ color: "#4aa3f0", opacity: ".5" }}
            >
              {"5"}
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 34% 30%,#fff9,transparent 46%),#4aa3f0",
                boxShadow: "0 0 24px -2px #4aa3f0",
                marginBottom: "18px",
              }}
            ></div>
            <h3 style={{ fontSize: "1.35rem" }}>{"Throat Chakra"}</h3>
            <p
              style={{
                color: "#4aa3f0",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                marginBottom: "6px",
              }}
            >
              {"Vishuddha"}
            </p>
            <p>
              <b style={{ fontWeight: "400" }}>{"741 Hz"}</b>
              {" · G · Ether"}
            </p>
          </div>
          <div
            className={"step reveal"}
            data-delay={"210"}
            style={{
              borderColor: "#66c96b44",
              background: "linear-gradient(175deg,#66c96b18,#66c96b06)",
            }}
          >
            <div
              className={"step__num"}
              style={{ color: "#66c96b", opacity: ".5" }}
            >
              {"4"}
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 34% 30%,#fff9,transparent 46%),#66c96b",
                boxShadow: "0 0 24px -2px #66c96b",
                marginBottom: "18px",
              }}
            ></div>
            <h3 style={{ fontSize: "1.35rem" }}>{"Heart Chakra"}</h3>
            <p
              style={{
                color: "#66c96b",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                marginBottom: "6px",
              }}
            >
              {"Anahata"}
            </p>
            <p>
              <b style={{ fontWeight: "400" }}>{"639 Hz"}</b>
              {" · F · Air"}
            </p>
          </div>
          <div
            className={"step reveal"}
            data-delay={"280"}
            style={{
              borderColor: "#f5d34a44",
              background: "linear-gradient(175deg,#f5d34a18,#f5d34a06)",
            }}
          >
            <div
              className={"step__num"}
              style={{ color: "#f5d34a", opacity: ".5" }}
            >
              {"3"}
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 34% 30%,#fff9,transparent 46%),#f5d34a",
                boxShadow: "0 0 24px -2px #f5d34a",
                marginBottom: "18px",
              }}
            ></div>
            <h3 style={{ fontSize: "1.35rem" }}>{"Solar Plexus"}</h3>
            <p
              style={{
                color: "#f5d34a",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                marginBottom: "6px",
              }}
            >
              {"Manipura"}
            </p>
            <p>
              <b style={{ fontWeight: "400" }}>{"528 Hz"}</b>
              {" · E · Fire"}
            </p>
          </div>
          <div
            className={"step reveal"}
            data-delay={"350"}
            style={{
              borderColor: "#f29a3d44",
              background: "linear-gradient(175deg,#f29a3d18,#f29a3d06)",
            }}
          >
            <div
              className={"step__num"}
              style={{ color: "#f29a3d", opacity: ".5" }}
            >
              {"2"}
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 34% 30%,#fff9,transparent 46%),#f29a3d",
                boxShadow: "0 0 24px -2px #f29a3d",
                marginBottom: "18px",
              }}
            ></div>
            <h3 style={{ fontSize: "1.35rem" }}>{"Sacral Chakra"}</h3>
            <p
              style={{
                color: "#f29a3d",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                marginBottom: "6px",
              }}
            >
              {"Svadhisthana"}
            </p>
            <p>
              <b style={{ fontWeight: "400" }}>{"417 Hz"}</b>
              {" · D · Water"}
            </p>
          </div>
          <div
            className={"step reveal"}
            data-delay={"420"}
            style={{
              borderColor: "#ef4b4b44",
              background: "linear-gradient(175deg,#ef4b4b18,#ef4b4b06)",
            }}
          >
            <div
              className={"step__num"}
              style={{ color: "#ef4b4b", opacity: ".5" }}
            >
              {"1"}
            </div>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 34% 30%,#fff9,transparent 46%),#ef4b4b",
                boxShadow: "0 0 24px -2px #ef4b4b",
                marginBottom: "18px",
              }}
            ></div>
            <h3 style={{ fontSize: "1.35rem" }}>{"Root Chakra"}</h3>
            <p
              style={{
                color: "#ef4b4b",
                fontFamily: "var(--font-display)",
                fontStyle: "italic",
                marginBottom: "6px",
              }}
            >
              {"Muladhara"}
            </p>
            <p>
              <b style={{ fontWeight: "400" }}>{"396 Hz"}</b>
              {" · C · Earth"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChakrasHow() {
  return (
    <section className={"section"} id={"how"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" The practice"}
        </p>
        <h2 className={"section__title reveal"}>
          {"How to "}
          <em>{"practise"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Simple, unhurried, repeatable. Five minutes is a complete practice."
          }
        </p>
      </div>
      <div className={"ritual__steps"}>
        <div className={"step reveal"}>
          <div className={"step__num"}>{"01"}</div>
          <h3>{"Choose"}</h3>
          <p>
            {
              "Choose by colour, symbolism or curiosity. This is a traditional contemplative map, not a way to diagnose feelings or health."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"120"}>
          <div className={"step__num"}>{"02"}</div>
          <h3>{"Sit & see"}</h3>
          <p>
            {
              "Sit comfortably. Let the colour fill the screen and breathe in a way that feels natural to you."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"240"}>
          <div className={"step__num"}>{"03"}</div>
          <h3>{"Listen"}</h3>
          <p>
            {
              "Play the tone if you like, set a timer and use the colour as a point of attention."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"360"}>
          <div className={"step__num"}>{"04"}</div>
          <h3>{"Release"}</h3>
          <p>
            {
              "When the bell rings, let it go. Notice what feels different before you open your eyes."
            }
          </p>
        </div>
      </div>
      <div className={"caution reveal"}>
        <svg viewBox={"0 0 24 24"} className={"ico"}>
          <use href={"#i-alert"}></use>
        </svg>
        <p>
          <strong style={{ fontWeight: "500" }}>{"A note."}</strong>
          {
            " Chakra work is a contemplative tradition, not a medical treatment. If you carry significant trauma, practise gently or with a teacher you trust."
          }
        </p>
      </div>
    </section>
  );
}

function ChakrasSection6() {
  return (
    <section className={"cta"}>
      <div className={"cta__ring"} aria-hidden={"true"}></div>
      <div className={"cta__inner reveal"}>
        <svg viewBox={"0 0 48 48"} className={"cta__mark"}>
          <use href={"#logo-mark"}></use>
        </svg>
        <h2>
          {"End with a "}
          <em>{"sun salutation"}</em>
          {"."}
        </h2>
        <p>
          {
            "Movement before stillness — twelve poses to wake the body before you sit."
          }
        </p>
        <a href={"./yoga#surya-namaskar"} className={"btn btn--primary"}>
          <span>{"Open Surya Namaskar"}</span>
          <span className={"btn__ripple"}></span>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-arrow"}></use>
          </svg>
        </a>
      </div>
    </section>
  );
}
