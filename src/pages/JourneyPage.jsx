import React from "react";

export const pageData = {
  route: "/journey",
  title: "Journey — Sōma",
  description:
    "Review guided practice and audio playback time, a 30-day practice history and recent sessions. Data is stored only on this device.",
  page: "journey",
  scripts: [],
  hasFooter: true,
  upNext: [],
  chakras: [],
};

export default function JourneyPage() {
  return (
    <main id="top">
      <JourneyHero />
      <JourneySubnav />
      <JourneyJourneyPage />
    </main>
  );
}

function JourneyHero() {
  return (
    <section className={"page-hero"}>
      <div>
        <p className={"breadcrumb reveal"}>
          <a href={"./"}>{"Home"}</a>
          <span>{"/"}</span>
          {"Journey"}
        </p>
        <h1 className={"page-hero__title reveal"} data-delay={"80"}>
          {"Your practice, "}
          <em>{"gathered."}</em>
        </h1>
        <p className={"page-hero__lead reveal"} data-delay={"160"}>
          {
            "\n        A private record of guided practice and audio playback, stored only on this device.\n        These totals describe time logged; they do not measure outcomes or prove benefit.\n      "
          }
        </p>
      </div>
      <div className={"page-hero__aside"}>
        <div className={"stat-pill reveal"} data-delay={"220"}>
          <span>{"Practice today"}</span>
          <b id={"jToday"}>{"0s"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"300"}>
          <span>{"Practice this week"}</span>
          <b id={"jWeek"}>{"0s"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"380"}>
          <span>{"Days practised"}</span>
          <b id={"jDays"}>{"0"}</b>
        </div>
      </div>
    </section>
  );
}

function JourneySubnav() {
  return (
    <nav className={"subnav"} aria-label={"Journey sections"}>
      <a href={"#overview"} className={"is-current"}>
        {"Overview"}
      </a>
      <a href={"#heat"}>{"Last 30 days"}</a>
      <a href={"#patterns"}>{"By pattern"}</a>
      <a href={"#recent"}>{"Recent sessions"}</a>
    </nav>
  );
}

function JourneyJourneyPage() {
  return (
    <section className={"section"} id={"journeyPage"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Overview"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Time you chose for "}
          <em>{"practice"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "No targets to meet and no streak to protect. Practice and audio playback totals stay separate on this device. Background listening counts while playback remains active; your browser may pause audio to save power. Nothing is sent to a shared visitor counter."
          }
        </p>
      </div>
      <div className={"journey-stats"} id={"overview"}>
        <article className={"jstat reveal"}>
          <span className={"jstat__label"}>{"Guided practice"}</span>
          <b className={"jstat__value"} id={"jTotal"}>
            {"0s"}
          </b>
          <span className={"jstat__sub"} id={"jTotalSub"}>
            {"no sessions yet"}
          </span>
        </article>
        <article className={"jstat reveal"} data-delay={"80"}>
          <span className={"jstat__label"}>{"Current streak"}</span>
          <b className={"jstat__value"} id={"jStreak2"}>
            {"0"}
          </b>
          <span className={"jstat__sub"} id={"jStreakSub"}>
            {"days in a row"}
          </span>
        </article>
        <article className={"jstat reveal"} data-delay={"160"}>
          <span className={"jstat__label"}>{"Practice sessions"}</span>
          <b className={"jstat__value"} id={"jCount"}>
            {"0"}
          </b>
          <span className={"jstat__sub"}>{"completed on this device"}</span>
        </article>
        <article className={"jstat reveal"} data-delay={"200"}>
          <span className={"jstat__label"}>{"Audio playback"}</span>
          <b className={"jstat__value"} id={"jAudioTotal"}>
            {"0s"}
          </b>
          <span className={"jstat__sub"} id={"jAudioSub"}>
            {"no playback sessions yet"}
          </span>
        </article>
        <article className={"jstat reveal"} data-delay={"240"}>
          <span className={"jstat__label"}>{"Average"}</span>
          <b className={"jstat__value"} id={"jAverage"}>
            {"0s"}
          </b>
          <span className={"jstat__sub"}>{"per session"}</span>
        </article>
      </div>
      <div className={"journey-heat reveal"} id={"heat"}>
        <div className={"journey-heat__head"}>
          <h3>{"Guided practice · last 30 days"}</h3>
          <div className={"journey-heat__legend"} aria-hidden={"true"}>
            <span>{"less"}</span>
            <i data-level={"0"}></i>
            <i data-level={"1"}></i>
            <i data-level={"2"}></i>
            <i data-level={"3"}></i>
            <i data-level={"4"}></i>
            <span>{"more"}</span>
          </div>
        </div>
        <div
          className={"heat"}
          id={"jHeat"}
          role={"img"}
          aria-label={"Practice activity for the last 30 days"}
        ></div>
      </div>
      <div className={"journey-split"}>
        <div className={"journey-panel reveal"} id={"patterns"}>
          <h3>{"Practice breakdown"}</h3>
          <p className={"journey-panel__lead"}>
            {"Time logged by breathing rhythm or chakra timer."}
          </p>
          <div className={"bars"} id={"jBreakdown"}>
            <p className={"journey__empty"}>
              {"Your patterns will appear here after your first session."}
            </p>
          </div>
        </div>
        <div
          className={"journey-panel reveal"}
          data-delay={"100"}
          id={"recent"}
        >
          <div className={"journey-panel__head"}>
            <h3>{"Recent sessions"}</h3>
            <button className={"btn btn--text"} id={"jReset"} type={"button"}>
              {"Clear history"}
            </button>
          </div>
          <ul className={"recent"} id={"jRecent"}></ul>
        </div>
      </div>
      <div className={"cta cta--inline reveal"}>
        <div className={"cta__inner"}>
          <h2>
            {"Take a "}
            <em>{"small pause"}</em>
            {"."}
          </h2>
          <p>
            {
              "Three minutes is one option, not a target. Stop whenever you need to."
            }
          </p>
          <a href={"./breathing"} className={"btn btn--primary"}>
            <span>{"Start breathing"}</span>
            <span className={"btn__ripple"}></span>
            <svg viewBox={"0 0 24 24"} className={"ico"}>
              <use href={"#i-arrow"}></use>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
