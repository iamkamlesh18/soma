import React from "react";

export const pageData = {
  route: "/breathing",
  title: "Guided Breathing — Sōma",
  description:
    "Guided breathwork with a live breathing orb: simple 4–4, box breathing, 4–4 breath, 4–7–8 and the 4:6 sleep breath, plus ambient soundscapes.",
  page: "breathing",
  scripts: ["assets/js/breath.js", "assets/js/pranayama.js"],
  hasFooter: true,
  upNext: [],
  chakras: [],
};

export default function BreathingPage() {
  return (
    <main id="top">
      <BreathingHero />
      <BreathingSubnav />
      <BreathingBreathe />
      <BreathingSection4 />
      <BreathingPranayama />
      <BreathingHow />
      <BreathingSection7 />
    </main>
  );
}

function BreathingHero() {
  return (
    <section className={"page-hero"}>
      <div>
        <p className={"breadcrumb reveal"}>
          <a href={"./"}>{"Home"}</a>
          <span>{"/"}</span>
          {"Breathing"}
        </p>
        <h1 className={"page-hero__title reveal"} data-delay={"80"}>
          {"The "}
          <em>{"breathing"}</em>
          {" studio"}
        </h1>
        <p className={"page-hero__lead reveal"} data-delay={"160"}>
          {
            "\n        Eight rhythms, each with its own character. Follow the light — expanding as you\n        inhale, holding as you pause, settling as you release. Nothing to memorise, the orb leads.\n      "
          }
        </p>
      </div>
      <div className={"page-hero__aside"}>
        <div className={"stat-pill reveal"} data-delay={"220"}>
          <span>{"Patterns included"}</span>
          <b>{"5"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"300"}>
          <span>{"Typical cycle"}</span>
          <b>{"8–20 s"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"380"}>
          <span>{"For"}</span>
          <b>{"a gentle pause"}</b>
        </div>
      </div>
    </section>
  );
}

function BreathingSubnav() {
  return (
    <nav className={"subnav"} aria-label={"Breathing sections"}>
      <a href={"#breathe"} className={"is-current"}>
        {"Guided breathing"}
      </a>
      <a href={"./nature"}>{"Nature sounds"}</a>
      <a href={"#pranayama"}>{"Pranayama"}</a>
      <a href={"#how"}>{"How it works"}</a>
    </nav>
  );
}

function BreathingBreathe() {
  return (
    <section className={"section breathe"} id={"breathe"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Guided breathwork"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Choose your "}
          <em>{"rhythm"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Each pattern is defined by counts: inhale · hold · exhale · (hold out). Start with four-four — it is the simplest place to begin."
          }
        </p>
      </div>
      <div className={"breath__grid"}>
        <div className={"patterns reveal"}>
          <p className={"patterns__label"}>{"Choose your rhythm"}</p>
          <div
            className={"patterns__list"}
            role={"tablist"}
            aria-label={"Breathing patterns"}
          >
            <button
              className={"pattern is-active"}
              role={"tab"}
              aria-selected={"true"}
              data-name={"4–4 Equal Breath"}
              data-desc={
                "Four in, four out. The gentlest starting point — even and steady, with no holds to remember."
              }
              data-in={"4"}
              data-holdin={"0"}
              data-out={"4"}
              data-holdout={"0"}
            >
              <span className={"pattern__index"}>{"01"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>{"4–4 Equal Breath"}</span>
                <span className={"pattern__meta"}>{"4 · 4"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
            <button
              className={"pattern"}
              role={"tab"}
              aria-selected={"false"}
              data-name={"Box Breathing"}
              data-desc={
                "Four equal sides: inhale, pause, exhale, pause. Keep each count comfortable; you can shorten or skip the holds."
              }
              data-in={"4"}
              data-holdin={"4"}
              data-out={"4"}
              data-holdout={"4"}
            >
              <span className={"pattern__index"}>{"02"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>{"Box Breathing"}</span>
                <span className={"pattern__meta"}>{"4 · 4 · 4 · 4"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
            <button
              className={"pattern"}
              role={"tab"}
              aria-selected={"false"}
              data-name={"4-4-4 Breath"}
              data-desc={
                "In for four, pause for four, out for four. A simple three-part rhythm; make the counts shorter if needed."
              }
              data-in={"4"}
              data-holdin={"4"}
              data-out={"4"}
              data-holdout={"0"}
            >
              <span className={"pattern__index"}>{"03"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>{"4–4–4 Calming"}</span>
                <span className={"pattern__meta"}>{"4 · 4 · 4"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
            <button
              className={"pattern"}
              role={"tab"}
              aria-selected={"false"}
              data-name={"4–7–8 Relax"}
              data-desc={
                "A longer exhale gives you a clear pace to follow. Keep it easy and skip the hold if it feels strained."
              }
              data-in={"4"}
              data-holdin={"7"}
              data-out={"8"}
              data-holdout={"0"}
            >
              <span className={"pattern__index"}>{"04"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>{"4–7–8 Relax"}</span>
                <span className={"pattern__meta"}>{"4 · 7 · 8"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
            <button
              className={"pattern"}
              role={"tab"}
              aria-selected={"false"}
              data-name={"4-6 Breath"}
              data-desc={
                "Four in, six out. A gentle longer-exhale option; let the breath stay quiet and unforced."
              }
              data-in={"4"}
              data-holdin={"0"}
              data-out={"6"}
              data-holdout={"0"}
            >
              <span className={"pattern__index"}>{"05"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>{"4 : 6 Sleep Breath"}</span>
                <span className={"pattern__meta"}>{"4 · 6"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
            <button
              className={"pattern"}
              role={"tab"}
              aria-selected={"false"}
              data-name={"4-8 Breathing"}
              data-desc={
                "Four in, eight out. Let the exhale lengthen only as far as it stays comfortable."
              }
              data-in={"4"}
              data-holdin={"0"}
              data-out={"8"}
              data-holdout={"0"}
            >
              <span className={"pattern__index"}>{"06"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>
                  {"4 : 8 Extended Exhale"}
                </span>
                <span className={"pattern__meta"}>{"4 · 8"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
            <button
              className={"pattern"}
              role={"tab"}
              aria-selected={"false"}
              data-name={"Coherent 5-5"}
              data-desc={
                "An even, unhurried rhythm. If five counts feel too long, choose a shorter pattern instead."
              }
              data-in={"5"}
              data-holdin={"0"}
              data-out={"5"}
              data-holdout={"0"}
            >
              <span className={"pattern__index"}>{"07"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>{"5 : 5 Coherent"}</span>
                <span className={"pattern__meta"}>{"5 · 5"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
            <button
              className={"pattern"}
              role={"tab"}
              aria-selected={"false"}
              data-name={"Physiological Sigh"}
              data-desc={
                "Two gentle inhales through the nose, then one easy exhale through the mouth. Stop if the extra inhale feels uncomfortable."
              }
              data-in={"2"}
              data-holdin={"0"}
              data-out={"6"}
              data-holdout={"0"}
              data-topup={"2"}
            >
              <span className={"pattern__index"}>{"08"}</span>
              <span className={"pattern__body"}>
                <span className={"pattern__name"}>{"Physiological Sigh"}</span>
                <span className={"pattern__meta"}>{"2 · 2 · 6"}</span>
              </span>
              <span className={"pattern__bar"}>
                <i></i>
              </span>
            </button>
          </div>
          <div className={"patterns__note"}>
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-sparkle"}></use>
            </svg>
            <p>
              {
                "Four in, four out. The gentlest starting point — even and steady, with no holds to remember."
              }
            </p>
          </div>
        </div>
        <div
          className={"breath-stage reveal"}
          data-delay={"120"}
          data-breath={""}
        >
          <div className={"breath-orb"} id={"breathOrb"} data-phase={"idle"}>
            <div className={"bo__halo bo__halo--1"}></div>
            <div className={"bo__halo bo__halo--2"}></div>
            <div className={"bo__halo bo__halo--3"}></div>
            <svg
              className={"bo__progress"}
              viewBox={"0 0 300 300"}
              aria-hidden={"true"}
            >
              <defs>
                <linearGradient
                  id={"pgrad"}
                  x1={"0"}
                  y1={"0"}
                  x2={"1"}
                  y2={"1"}
                >
                  <stop offset={"0"} stop-color={"#79f2dc"}></stop>
                  <stop offset={".55"} stop-color={"#8b7bf7"}></stop>
                  <stop offset={"1"} stop-color={"#f7a9c9"}></stop>
                </linearGradient>
              </defs>
              <circle
                className={"bo__track"}
                cx={"150"}
                cy={"150"}
                r={"138"}
              ></circle>
              <circle
                className={"bo__ring"}
                cx={"150"}
                cy={"150"}
                r={"138"}
              ></circle>
            </svg>
            <div className={"bo__scale"}>
              <div className={"bo__body"}></div>
            </div>
            <div className={"bo__content"}>
              <span className={"bo__phase"} id={"boPhase"}>
                {"Ready?"}
              </span>
              <span className={"bo__count"} id={"boCount"}>
                {"∞"}
              </span>
              <span className={"bo__hint"} id={"boHint"}>
                {"press begin"}
              </span>
            </div>
          </div>
          <div className={"breath-controls"}>
            <button
              className={"btn btn--primary btn--wide"}
              id={"breathToggle"}
            >
              <span id={"breathToggleLabel"}>{"Begin"}</span>
              <svg
                viewBox={"0 0 24 24"}
                className={"ico"}
                id={"breathToggleIcon"}
              >
                <use href={"#i-play"}></use>
              </svg>
              <span className={"btn__ripple"}></span>
            </button>
            <button
              className={"btn btn--icon"}
              id={"breathReset"}
              aria-label={"Reset breathing session"}
              title={"Reset"}
            >
              <svg viewBox={"0 0 24 24"} className={"ico"}>
                <use href={"#i-reset"}></use>
              </svg>
            </button>
          </div>
          <div className={"breath-stats"}>
            <div>
              <b id={"statCycles"}>{"0"}</b>
              <span>{"cycles"}</span>
            </div>
            <div>
              <b id={"statTime"}>{"0:00"}</b>
              <span>{"elapsed"}</span>
            </div>
            <div>
              <b id={"statRhythm"}>{"4·4·4·4"}</b>
              <span>{"rhythm"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BreathingSection4() {
  return (
    <section className={"cta cta--inline reveal"}>
      <div className={"cta__inner"}>
        <h2>
          {"Settle into "}
          <em>{"sound."}</em>
        </h2>
        <p>{"Layer rain, ocean, forest and more in the sound garden."}</p>
        <a href={"./nature"} className={"btn btn--primary"}>
          <span>{"Explore nature sounds"}</span>
          <span className={"btn__ripple"}></span>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-arrow"}></use>
          </svg>
        </a>
      </div>
    </section>
  );
}

function BreathingPranayama() {
  return (
    <section className={"section"} id={"pranayama"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Pranayama"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Three "}
          <em>{"breaths"}</em>
          {" to know"}
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Seated, spine tall, on an empty stomach. Press play to hear the rhythm of each one before you try it."
          }
        </p>
      </div>
      <div className={"prana-grid"}>
        <article className={"card prana reveal"}>
          <div className={"prana__head"}>
            <div>
              <h3>{"Kapalbhati"}</h3>
              <p className={"prana__sanskrit"}>{"Skull-shining breath"}</p>
            </div>
            <span className={"prana__icon"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-leaf"}></use>
              </svg>
            </span>
          </div>
          <p>
            {
              "A traditional active-exhale practice. Keep the effort light, follow a teacher’s guidance and stop if you feel dizzy."
            }
          </p>
          <ol>
            <li>{"Sit tall, spine long, hands resting on the knees."}</li>
            <li>
              {
                "Exhale sharply by pulling the belly in; let the inhale happen passively."
              }
            </li>
            <li>
              {
                "Start with 20 pumps, rest, then another 20. Build slowly to 50."
              }
            </li>
          </ol>
          <div className={"prana__foot"}>
            <span>{"3 rounds · morning"}</span>
            <button className={"prana__play"} data-rhythm={"kapalbhati"}>
              <svg viewBox={"0 0 24 24"} className={"ico"}>
                <use href={"#i-play"}></use>
              </svg>
              {" Hear rhythm"}
            </button>
          </div>
        </article>
        <article className={"card prana reveal"} data-delay={"100"}>
          <div className={"prana__head"}>
            <div>
              <h3>{"Bhramari"}</h3>
              <p className={"prana__sanskrit"}>{"Humming-bee breath"}</p>
            </div>
            <span className={"prana__icon"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-wave"}></use>
              </svg>
            </span>
          </div>
          <p>
            {
              "Hum softly on the exhale with the ears gently closed. Notice the vibration and sound, without forcing the breath."
            }
          </p>
          <ol>
            <li>
              {"Close the ears with the thumbs and the eyes with the fingers."}
            </li>
            <li>
              {
                "Inhale through the nose, then hum one long “mmmm” on the exhale."
              }
            </li>
            <li>
              {"Repeat seven times, letting the sound fill the whole head."}
            </li>
          </ol>
          <div className={"prana__foot"}>
            <span>{"7 rounds · any time"}</span>
            <button className={"prana__play"} data-rhythm={"bhramari"}>
              <svg viewBox={"0 0 24 24"} className={"ico"}>
                <use href={"#i-play"}></use>
              </svg>
              {" Hear tone"}
            </button>
          </div>
        </article>
        <article className={"card prana reveal"} data-delay={"200"}>
          <div className={"prana__head"}>
            <div>
              <h3>{"Bhastrika"}</h3>
              <p className={"prana__sanskrit"}>{"Bellows breath"}</p>
            </div>
            <span className={"prana__icon"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-flame"}></use>
              </svg>
            </span>
          </div>
          <p>
            {
              "Equal, forceful inhales and exhales through the nose — like pumping air into a fire. Warming and activating; use with care."
            }
          </p>
          <ol>
            <li>
              {"Sit comfortably with the back straight and shoulders relaxed."}
            </li>
            <li>
              {
                "Breathe forcefully in and out through the nose, about one cycle per second."
              }
            </li>
            <li>
              {
                "Do 10–20 breaths, then rest and breathe normally before the next round."
              }
            </li>
          </ol>
          <div className={"prana__foot"}>
            <span>{"3 rounds · build slowly"}</span>
            <button className={"prana__play"} data-rhythm={"bhastrika"}>
              <svg viewBox={"0 0 24 24"} className={"ico"}>
                <use href={"#i-play"}></use>
              </svg>
              {" Hear rhythm"}
            </button>
          </div>
        </article>
      </div>
      <div className={"caution reveal"}>
        <svg viewBox={"0 0 24 24"} className={"ico"}>
          <use href={"#i-alert"}></use>
        </svg>
        <p>
          <strong style={{ fontWeight: "500" }}>{"Take care."}</strong>
          {
            " Skip forceful practices (kapalbhati, bhastrika) during pregnancy, or with high blood pressure, heart conditions, hernia, epilepsy or recent surgery. Stop immediately if you feel dizzy, and return to normal breathing. This is education, not medical advice."
          }
        </p>
      </div>
    </section>
  );
}

function BreathingHow() {
  return (
    <section className={"section"} id={"how"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" The method"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Three minutes, "}
          <em>{"every day"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Small and repeatable beats heroic and rare. Here is the whole practice."
          }
        </p>
      </div>
      <div className={"ritual__steps"}>
        <div className={"step reveal"}>
          <div className={"step__num"}>{"01"}</div>
          <h3>{"Settle"}</h3>
          <p>
            {
              "Sit comfortably. Let your shoulders drop. Nothing to fix, nowhere to be."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"120"}>
          <div className={"step__num"}>{"02"}</div>
          <h3>{"Follow the light"}</h3>
          <p>
            {
              "Inhale as the orb grows, exhale as it returns. Your breath finds its pace."
            }
          </p>
        </div>
        <div className={"step reveal"} data-delay={"240"}>
          <div className={"step__num"}>{"03"}</div>
          <h3>{"Return"}</h3>
          <p>
            {
              "Open your eyes slowly. Carry a fraction of that stillness into the hour."
            }
          </p>
        </div>
      </div>
    </section>
  );
}

function BreathingSection7() {
  return (
    <section className={"cta"}>
      <div className={"cta__ring"} aria-hidden={"true"}></div>
      <div className={"cta__inner reveal"}>
        <svg viewBox={"0 0 48 48"} className={"cta__mark"}>
          <use href={"#logo-mark"}></use>
        </svg>
        <h2>
          {"Make room for a "}
          <em>{"small pause."}</em>
        </h2>
        <p>
          {
            "Continue into sun salutations, explore contemplative tones or choose a song for listening."
          }
        </p>
        <a href={"./yoga"} className={"btn btn--primary"}>
          <span>{"Explore yoga"}</span>
          <span className={"btn__ripple"}></span>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-arrow"}></use>
          </svg>
        </a>
      </div>
    </section>
  );
}
