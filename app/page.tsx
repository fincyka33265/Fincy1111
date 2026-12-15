import TopBar from "@/components/TopBar";
import ProjectMatrix from "@/components/ProjectMatrix";

// const stats = [
//   { num: "96", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
//   { num: "12", text: "Sed do eiusmod tempor incididunt ut labore et dolore." },
//   { num: "8 yrs", text: "Ut enim ad minim veniam, quis nostrud exercitation." },
//   { num: "4.9", text: "Duis aute irure dolor in reprehenderit in voluptate." },
// ];

const work = [
  { title: "Project One", year: "2026" },
  { title: "Project Two", year: "2025" },
  { title: "Project Three", year: "2025" },
  { title: "Project Four", year: "2024" },
  { title: "Project Five", year: "2023" },
];

const skills = [
  ["Skill One", "Python"],
  ["Skill Two", "Java"],
  ["Skill Three", "C"],
  ["Skill Four", "C++"],
];

export default function Home() {
  return (
    <>
      <TopBar />
      <div className="wrap">
        <div className="masthead">
          <div className="logo">
            <b>Fincy</b> | Portfolio
          </div>
          <div className="meta">An aspiring data analyst &middot; Available for work</div>
        </div>

        <section id="overview">
          <div className="hero">
            <div>
              <div className="eyebrow">01 &mdash; Overview</div>
              <h1>Designer &amp; developer building thoughtful things.</h1>
              <p className="lede">
                Motivated Computer Science graduate with a foundation in software engineering, artifical intelligence, machine learning, and data analytics.
              </p>
            </div>
            <ProjectMatrix />
          </div>
        </section>

        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.num}>
              <div className="num">{s.num}</div>
              <p>{s.text}</p>
            </div>
          ))}
        </div>

        {/* <section id="work">
          <div className="eyebrow">02 &mdash; Selected work</div>
          <h2>Lorem ipsum dolor sit amet.</h2>
          <div className="work-list">
            {work.map((w, i) => (
              <a href="#work" className="work-item" key={w.title} style={{ textDecoration: "none" }}>
                <span className="idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="title">{w.title}</span>
                <span className="desc">
                  Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                </span>
                <span className="year">{w.year}</span>
              </a>
            ))}
          </div>
        </section> */}

        <section id="about">
          <div className="eyebrow">02 &mdash; About</div>
          <h2>Duis aute irure dolor.</h2>
          <div className="two-col">
            <div>
              <p>
                Has a strong foundation in Python (numpy, matplotlib, django), Java, C, Javascript (Next.js), C++ and R.
              </p>
              <p>
                ---
              </p>
            </div>
            <ul className="skills">
              {skills.map(([a, b]) => (
                <li key={a}>
                  <span>{a}</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact">
          <div className="eyebrow">04 &mdash; Contact</div>
          <h2>Let&apos;s work together.</h2>
          <a className="contact-link" href="mailto:fincyka33265@gmail.com">
            fincyka33265@gmail.com
          </a>
          <div className="socials">
            <a href="https://github.com/fincyka33265">GitHub</a>
            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
          </div>
        </section>

        <footer>
          <span>&copy; 2026 Fincy K A</span>
          <span>Built with Next.js</span>
        </footer>
      </div>
    </>
  );
}
