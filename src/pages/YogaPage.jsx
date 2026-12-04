import React from "react";

export const pageData = {
  route: "/yoga",
  title: "Yoga — Surya Namaskar — Sōma",
  description:
    "Surya Namaskar explained step by step: the twelve poses with Sanskrit names, breathing cues, chakra focus and the mantra for each step, plus a guided video and supportive exercises.",
  page: "yoga",
  scripts: ["assets/js/yoga.js"],
  hasFooter: true,
  upNext: [],
  chakras: [],
};

export default function YogaPage() {
  return (
    <main id="top">
      <YogaHero />
      <YogaSubnav />
      <YogaSuryaNamaskar />
      <YogaMantras />
      <YogaWatch />
      <YogaExercises />
      <YogaSection7 />
    </main>
  );
}

function YogaHero() {
  return (
    <section className={"page-hero"}>
      <div>
        <p className={"breadcrumb reveal"}>
          <a href={"./"}>{"Home"}</a>
          <span>{"/"}</span>
          {"Yoga"}
        </p>
        <h1 className={"page-hero__title reveal"} data-delay={"80"}>
          {"Sun & "}
          <em>{"breath"}</em>
          {","}
          <br />
          {"every morning."}
        </h1>
        <p className={"page-hero__lead reveal"} data-delay={"160"}>
          {
            "\n        Surya Namaskar — the sun salutation — is twelve linked poses that carry you through\n        one complete round of breath. Below is the full sequence with Sanskrit names, the mantra\n        for each step, and what each pose asks of the body.\n      "
          }
        </p>
      </div>
      <div className={"page-hero__aside"}>
        <div className={"stat-pill reveal"} data-delay={"220"}>
          <span>{"Poses per round"}</span>
          <b>{"12"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"300"}>
          <span>{"Time per round"}</span>
          <b>{"~60 s"}</b>
        </div>
        <div className={"stat-pill reveal"} data-delay={"380"}>
          <span>{"Classical rounds"}</span>
          <b>{"12"}</b>
        </div>
      </div>
    </section>
  );
}

function YogaSubnav() {
  return (
    <nav className={"subnav"} aria-label={"Yoga sections"}>
      <a href={"#surya-namaskar"} className={"is-current"}>
        {"Surya Namaskar"}
      </a>
      <a href={"#mantras"}>{"Mantras"}</a>
      <a href={"#watch"}>{"Watch"}</a>
      <a href={"#exercises"}>{"Exercises"}</a>
      <a href={"./breathing#pranayama"}>{"Pranayama →"}</a>
    </nav>
  );
}

function YogaSuryaNamaskar() {
  return (
    <section className={"section"} id={"surya-namaskar"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" The sun salutation"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Twelve steps, "}
          <em>{"one breath"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "\n        Move on the breath: inhale to lengthen, exhale to fold and release, and hold the breath\n        briefly at the eight-limbed salute. Two sets of twelve poses — right leg leading, then left —\n        make one complete round.\n      "
          }
        </p>
      </div>
      <div className={"sn-key reveal"}>
        <div>
          <span className={"k k--in"}></span>
          <b>{"Inhale"}</b>
          {" — lengthen, lift, open"}
        </div>
        <div>
          <span className={"k k--out"}></span>
          <b>{"Exhale"}</b>
          {" — fold, lower, release"}
        </div>
        <div>
          <span className={"k k--hold"}></span>
          <b>{"Hold"}</b>
          {" — stay still, stay soft"}
        </div>
      </div>
      <div className={"sn-list"}>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"01"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Prayer Pose"}</h3>
                <p className={"sn-step__sk"}>{"Pranamasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Exhale"}</span>
                <span className={"tag tag--lilac"}>{"Anahata (heart)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Stand at the front of the mat, feet together. Bring the palms together at the heart, shoulders soft, eyes gently closed. Exhale as you arrive."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Mitraya Namah"}</b>
                <i>{"Salutations to the friend of all"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Pause in a steady stance and notice the breath before beginning."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"02"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Raised Arms"}</h3>
                <p className={"sn-step__sk"}>{"Hasta Uttanasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Inhale"}</span>
                <span className={"tag tag--lilac"}>{"Vishuddha (throat)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Inhale and sweep the arms overhead, biceps beside the ears. Reach up from the heels to the fingertips; a small, kind backbend is plenty."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Ravaye Namah"}</b>
                <i>{"Salutations to the shining, radiant one"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Lengthen the front of the body; keep the backbend small and comfortable."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"03"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Standing Forward Fold"}</h3>
                <p className={"sn-step__sk"}>{"Padahastasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Exhale"}</span>
                <span className={"tag tag--lilac"}>
                  {"Svadhisthana (sacral)"}
                </span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Exhale and hinge from the hips, folding forward with a long spine. Keep the knees soft and place the palms beside the feet."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Suryaya Namah"}</b>
                <i>{"Salutations to the sun, dispeller of darkness"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Fold from the hips and soften the knees if the backs of the legs feel tight."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"04"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Equestrian Pose"}</h3>
                <p className={"sn-step__sk"}>{"Ashwa Sanchalanasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Inhale"}</span>
                <span className={"tag tag--lilac"}>{"Ajna (third eye)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Inhale and take the right leg back, right knee to the floor. The left foot stays between the palms; press the hips forward and look up."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Bhanave Namah"}</b>
                <i>{"Salutations to the one who illuminates"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Settle into a low lunge; use padding under the knee if helpful."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"05"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Plank / Mountain"}</h3>
                <p className={"sn-step__sk"}>{"Dandasana / Parvatasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Exhale"}</span>
                <span className={"tag tag--lilac"}>{"Vishuddha (throat)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Exhale and take the left leg back so the body forms one long line. Arms under the shoulders, hips level, gaze down and slightly forward."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Khagaya Namah"}</b>
                <i>{"Salutations to the one who moves through the sky"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Keep a long line from head to heels, or lower the knees for support."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"06"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Eight-Limbed Salute"}</h3>
                <p className={"sn-step__sk"}>{"Ashtanga Namaskara"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>
                  {"Hold (breath suspended)"}
                </span>
                <span className={"tag tag--lilac"}>
                  {"Manipura (solar plexus)"}
                </span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Gently lower the knees, chest and chin to the floor — eight points of contact. Keep the hips slightly lifted and the elbows tucked."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Pushne Namah"}</b>
                <i>{"Salutations to the nourisher of all"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "A kneeling lowering variation; skip it if your shoulders or wrists feel strained."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"07"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Cobra"}</h3>
                <p className={"sn-step__sk"}>{"Bhujangasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Inhale"}</span>
                <span className={"tag tag--lilac"}>
                  {"Svadhisthana (sacral)"}
                </span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Inhale and slide forward, pressing the palms down to lift the chest. Elbows soft, shoulders away from the ears, gaze forward."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Hiranyagarbhaya Namah"}</b>
                <i>{"Salutations to the golden cosmic self"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Lift the chest only as far as the back feels comfortable; keep the shoulders soft."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"08"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Downward Dog"}</h3>
                <p className={"sn-step__sk"}>{"Adho Mukha Svanasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Exhale"}</span>
                <span className={"tag tag--lilac"}>{"Vishuddha (throat)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Exhale and lift the hips high and back into an inverted V. Heels reach for the floor, head relaxed between the arms."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Marichaye Namah"}</b>
                <i>{"Salutations to the one with infinite rays"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Bend the knees freely and let the head rest between the arms."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"09"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Equestrian Pose"}</h3>
                <p className={"sn-step__sk"}>{"Ashwa Sanchalanasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Inhale"}</span>
                <span className={"tag tag--lilac"}>{"Ajna (third eye)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Inhale and step the right foot forward between the palms, left knee down. This mirrors step four."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Adityaya Namah"}</b>
                <i>{"Salutations to the infinite, son of Aditi"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Step into a low lunge on the opposite side; adjust the depth to your comfort."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"10"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Standing Forward Fold"}</h3>
                <p className={"sn-step__sk"}>{"Padahastasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Exhale"}</span>
                <span className={"tag tag--lilac"}>
                  {"Svadhisthana (sacral)"}
                </span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Exhale and step the left foot forward to meet the right. Fold forward once more, palms beside the feet."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Savitre Namah"}</b>
                <i>{"Salutations to the one responsible for life"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Return to a forward fold, bending the knees as much as you need."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"11"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Raised Arms"}</h3>
                <p className={"sn-step__sk"}>{"Hasta Uttanasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Inhale"}</span>
                <span className={"tag tag--lilac"}>{"Vishuddha (throat)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Inhale and roll the spine up, sweeping the arms overhead. Reach up more than you bend back."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Arkaya Namah"}</b>
                <i>{"Salutations to the one worthy of praise and glory"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Rise with control and keep the reach easy rather than forcing a backbend."
                }
              </p>
            </div>
          </div>
        </article>
        <article className={"sn-step reveal"}>
          <div className={"sn-step__num"}>{"12"}</div>
          <div className={"sn-step__main"}>
            <div className={"sn-step__head"}>
              <div>
                <h3>{"Prayer Pose"}</h3>
                <p className={"sn-step__sk"}>{"Pranamasana"}</p>
              </div>
              <div className={"sn-step__badges"}>
                <span className={"tag tag--gold"}>{"Exhale"}</span>
                <span className={"tag tag--lilac"}>{"Anahata (heart)"}</span>
              </div>
            </div>
            <p className={"sn-step__does"}>
              {
                "Exhale and return the hands to the heart. Stand still for one full breath — one round is complete."
              }
            </p>
            <div className={"sn-step__foot"}>
              <div className={"sn-step__mantra"}>
                <span>{"Mantra"}</span>
                <b>{"Om Bhaskaraya Namah"}</b>
                <i>{"Salutations to the light that illumines"}</i>
              </div>
              <p className={"sn-step__body"}>
                {
                  "Pause for a natural breath before choosing whether to continue."
                }
              </p>
            </div>
          </div>
        </article>
      </div>
      <div className={"sn-rounds reveal"}>
        <span>{"Build up slowly"}</span>
        <b>{"3 · 6 · 12"}</b>
        <span>
          {
            "rounds over several weeks. Practise when comfortable, avoid moving right after a heavy meal, and never strain a joint to reach a shape."
          }
        </span>
      </div>
    </section>
  );
}

function YogaMantras() {
  return (
    <section className={"section"} id={"mantras"}>
      <div className={"section__head"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Chant with the pose"}
        </p>
        <h2 className={"section__title reveal"}>
          {"The twelve "}
          <em>{"mantras"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Six are salutations and six are names of the sun. Chant them aloud or silently to the rhythm of your breath."
          }
        </p>
      </div>
      <div className={"mantra-grid"}>
        <div className={"mantra reveal"} data-delay={"0"}>
          <span className={"mantra__n"}>{"1"}</span>
          <div>
            <b>{"Om Mitraya Namah"}</b>
            <i>{"Salutations to the friend of all"}</i>
            <small>{"Pranamasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"60"}>
          <span className={"mantra__n"}>{"2"}</span>
          <div>
            <b>{"Om Ravaye Namah"}</b>
            <i>{"Salutations to the shining, radiant one"}</i>
            <small>{"Hasta Uttanasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"120"}>
          <span className={"mantra__n"}>{"3"}</span>
          <div>
            <b>{"Om Suryaya Namah"}</b>
            <i>{"Salutations to the sun, dispeller of darkness"}</i>
            <small>{"Padahastasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"180"}>
          <span className={"mantra__n"}>{"4"}</span>
          <div>
            <b>{"Om Bhanave Namah"}</b>
            <i>{"Salutations to the one who illuminates"}</i>
            <small>{"Ashwa Sanchalanasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"0"}>
          <span className={"mantra__n"}>{"5"}</span>
          <div>
            <b>{"Om Khagaya Namah"}</b>
            <i>{"Salutations to the one who moves through the sky"}</i>
            <small>{"Dandasana / Parvatasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"60"}>
          <span className={"mantra__n"}>{"6"}</span>
          <div>
            <b>{"Om Pushne Namah"}</b>
            <i>{"Salutations to the nourisher of all"}</i>
            <small>{"Ashtanga Namaskara"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"120"}>
          <span className={"mantra__n"}>{"7"}</span>
          <div>
            <b>{"Om Hiranyagarbhaya Namah"}</b>
            <i>{"Salutations to the golden cosmic self"}</i>
            <small>{"Bhujangasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"180"}>
          <span className={"mantra__n"}>{"8"}</span>
          <div>
            <b>{"Om Marichaye Namah"}</b>
            <i>{"Salutations to the one with infinite rays"}</i>
            <small>{"Adho Mukha Svanasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"0"}>
          <span className={"mantra__n"}>{"9"}</span>
          <div>
            <b>{"Om Adityaya Namah"}</b>
            <i>{"Salutations to the infinite, son of Aditi"}</i>
            <small>{"Ashwa Sanchalanasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"60"}>
          <span className={"mantra__n"}>{"10"}</span>
          <div>
            <b>{"Om Savitre Namah"}</b>
            <i>{"Salutations to the one responsible for life"}</i>
            <small>{"Padahastasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"120"}>
          <span className={"mantra__n"}>{"11"}</span>
          <div>
            <b>{"Om Arkaya Namah"}</b>
            <i>{"Salutations to the one worthy of praise and glory"}</i>
            <small>{"Hasta Uttanasana"}</small>
          </div>
        </div>
        <div className={"mantra reveal"} data-delay={"180"}>
          <span className={"mantra__n"}>{"12"}</span>
          <div>
            <b>{"Om Bhaskaraya Namah"}</b>
            <i>{"Salutations to the light that illumines"}</i>
            <small>{"Pranamasana"}</small>
          </div>
        </div>
      </div>
    </section>
  );
}

function YogaWatch() {
  return (
    <section className={"section"} id={"watch"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Watch the sequence"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Follow along "}
          <em>{"once"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "A guided walkthrough from The Art of Living. Watching the transition between poses once is worth ten paragraphs of description."
          }
        </p>
      </div>
      <div className={"video-frame reveal"}>
        <iframe
          src={"https://www.youtube-nocookie.com/embed/IKzkc3FWx7g?rel=0"}
          title={
            "Surya Namaskar — steps for beginners, guided walkthrough by The Art of Living"
          }
          loading={"lazy"}
          allow={
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          }
          referrerpolicy={"strict-origin-when-cross-origin"}
          allowFullScreen
        ></iframe>
      </div>
      <p className={"video-credit reveal"}>
        {"\n      Video: "}
        <a
          href={"https://www.youtube.com/watch?v=IKzkc3FWx7g"}
          target={"_blank"}
          rel={"noopener noreferrer"}
        >
          {"Surya Namaskar (Sun Salutation) Steps for Beginners"}
        </a>
        {
          "\n      — The Art of Living. Sequence and mantras referenced from\n      "
        }
        <a
          href={
            "https://www.artofliving.org/in-en/yoga/yoga-poses/sun-salutation"
          }
          target={"_blank"}
          rel={"noopener noreferrer"}
        >
          {"Art of Living's Sun Salutation guide"}
        </a>
        {"\n      and "}
        <a
          href={"https://en.wikipedia.org/wiki/Sun_Salutation"}
          target={"_blank"}
          rel={"noopener noreferrer"}
        >
          {"Wikipedia"}
        </a>
        {".\n    "}
      </p>
    </section>
  );
}

function YogaExercises() {
  return (
    <section className={"section"} id={"exercises"}>
      <div className={"section__head section__head--center"}>
        <p className={"eyebrow reveal"}>
          <span className={"eyebrow__dot"}></span>
          {" Supportive movement"}
        </p>
        <h2 className={"section__title reveal"}>
          {"Simple "}
          <em>{"exercises"}</em>
        </h2>
        <p className={"section__lead reveal"}>
          {
            "Short, optional mobility ideas to help you ease into movement after sitting."
          }
        </p>
      </div>
      <div className={"ex-grid"}>
        <article className={"card ex reveal"}>
          <div className={"ex__top"}>
            <span className={"ex__badge"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-sun"}></use>
              </svg>
            </span>
            <div>
              <h3>{"Neck & shoulder rolls"}</h3>
              <span className={"ex__level"}>{"2 min · gentle"}</span>
            </div>
          </div>
          <p>
            {
              "Slow half-circles with the chin, then ten shoulder rolls each way. Release the neck before any backbend."
            }
          </p>
        </article>
        <article className={"card ex reveal"} data-delay={"100"}>
          <div className={"ex__top"}>
            <span className={"ex__badge"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-heart"}></use>
              </svg>
            </span>
            <div>
              <h3>{"Cat–cow flow"}</h3>
              <span className={"ex__level"}>{"2 min · spine"}</span>
            </div>
          </div>
          <p>
            {
              "On hands and knees, gently round and lengthen the spine with your breath. Stop short of any uncomfortable range."
            }
          </p>
        </article>
        <article className={"card ex reveal"} data-delay={"200"}>
          <div className={"ex__top"}>
            <span className={"ex__badge"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-brain"}></use>
              </svg>
            </span>
            <div>
              <h3>{"Tadasana — mountain"}</h3>
              <span className={"ex__level"}>{"1 min · balance"}</span>
            </div>
          </div>
          <p>
            {
              "Stand tall with feet comfortable. Lengthen through the crown and notice the support of the floor."
            }
          </p>
        </article>
        <article className={"card ex reveal"} data-delay={"100"}>
          <div className={"ex__top"}>
            <span className={"ex__badge"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-lotus"}></use>
              </svg>
            </span>
            <div>
              <h3>{"Seated twist"}</h3>
              <span className={"ex__level"}>{"1 min · each side"}</span>
            </div>
          </div>
          <p>
            {
              "Sit comfortably, place a hand near the opposite knee and turn only as far as feels easy. Keep the breath natural."
            }
          </p>
        </article>
        <article className={"card ex reveal"} data-delay={"200"}>
          <div className={"ex__top"}>
            <span className={"ex__badge"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-wind"}></use>
              </svg>
            </span>
            <div>
              <h3>{"Ankle & wrist circles"}</h3>
              <span className={"ex__level"}>{"1 min · joints"}</span>
            </div>
          </div>
          <p>
            {
              "Ten slow circles each ankle and wrist. Small movement that makes the forward fold and plank kind."
            }
          </p>
        </article>
        <article className={"card ex reveal"} data-delay={"300"}>
          <div className={"ex__top"}>
            <span className={"ex__badge"}>
              <svg viewBox={"0 0 24 24"}>
                <use href={"#i-moon"}></use>
              </svg>
            </span>
            <div>
              <h3>{"Legs up the wall"}</h3>
              <span className={"ex__level"}>{"5 min · rest"}</span>
            </div>
          </div>
          <p>
            {
              "Lie with the hips near a wall and legs raised only if comfortable. Rest for a few minutes or choose another position."
            }
          </p>
        </article>
      </div>
      <div className={"caution reveal"}>
        <svg viewBox={"0 0 24 24"} className={"ico"}>
          <use href={"#i-alert"}></use>
        </svg>
        <p>
          <strong style={{ fontWeight: "500" }}>{"Take care."}</strong>
          {
            " Skip inversions, deep backbends and the eight-limbed salute during pregnancy, or with high blood pressure, recent surgery or acute back, wrist or shoulder injury. Work with a qualified teacher in person when you can. This is education, not medical advice."
          }
        </p>
      </div>
    </section>
  );
}

function YogaSection7() {
  return (
    <section className={"cta"}>
      <div className={"cta__ring"} aria-hidden={"true"}></div>
      <div className={"cta__inner reveal"}>
        <svg viewBox={"0 0 48 48"} className={"cta__mark"}>
          <use href={"#logo-mark"}></use>
        </svg>
        <h2>
          {"Pranayama has"}
          <br />
          <em>{"its own room."}</em>
        </h2>
        <p>
          {
            "Kapalbhati, bhramari and bhastrika now live on the breathing page, with guided sounds and safety notes."
          }
        </p>
        <a href={"./breathing#pranayama"} className={"btn btn--primary"}>
          <span>{"Open pranayama"}</span>
          <span className={"btn__ripple"}></span>
          <svg viewBox={"0 0 24 24"} className={"ico"}>
            <use href={"#i-arrow"}></use>
          </svg>
        </a>
      </div>
    </section>
  );
}
