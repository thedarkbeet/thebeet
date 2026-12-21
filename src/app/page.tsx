import type { Project } from "@/components/project-item/project-item";

import { Icon } from "@/components/icons";
import ProjectItem from "@/components/project-item/project-item";
import SiteHeader from "@/components/site-header/site-header";

import { Action } from "../../design-system/components";

const github = "https://github.com/thedarkbeet";
const email = "serhiiburiak19@gmail.com";

const projects: Project[] = [
  {
    name: "BeetForge",
    repo: "beetforge",
    icon: "sword",
    description:
      "A habit tracker with RPG mechanics. Set goals, complete tasks and earn XP to level up.",
    stack: ["Next.js", "PostgreSQL", "Prisma"],
  },
  {
    name: "Workshop Parser",
    repo: "workshop-parser",
    icon: "crate",
    description:
      "Turns nested Steam Workshop collections into ready-to-paste server configs for Project Zomboid.",
    stack: ["TypeScript", "Next.js", "Steam API"],
  },
  {
    name: "Shots",
    repo: "shots",
    icon: "camera",
    description:
      "My street photography portfolio. I built a statically generated gallery for my documentary photo series.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
  },
];

const experience = [
  [
    "2023 – 2026",
    "Crew Lead",
    "Green Meadow Landscapes",
    "Joined a landscaping crew in Calgary and became crew lead in 2024. I trained new hires and coordinated teams of 4–10 on site.",
  ],
  [
    "2021 – 2022",
    "Frontend Developer",
    "Glimmity-Butterfly",
    "Built React and TypeScript forms, reusable components and authentication flows in a four-person team.",
  ],
  [
    "2020 – 2021",
    "Web Developer",
    "Almaz-webStudio",
    "Turned Figma designs into responsive company websites and online stores using JavaScript and SCSS.",
  ],
  [
    "2016 – 2018",
    "Computer System Technician",
    "Kyivstar",
    "Installed network cabling, configured switches and routers, and troubleshot Windows and Linux workstations.",
  ],
];

export default function Home() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero">
          <div className="wrap">
            <div className="status">
              Open to work
              <span>/</span>
              {" "}
              Calgary, Canada
            </div>
            <h1>
              Serhii Buriak
              <span>.</span>
            </h1>
            <p className="role">Full-stack Developer</p>
            <p className="intro">
              I build web apps with TypeScript, React and Node.js. Lately, I’ve
              been digging into network security and self-hosting.
            </p>
            <div className="actions">
              <Action variant="primary" href="#projects">
                View projects
                <Icon name="down" />
              </Action>
              <Action href={github}>
                <Icon name="github" />
                {" "}
                GitHub
              </Action>
            </div>
          </div>
        </section>
        <div className="wrap">
          <section id="projects">
            <div className="heading">
              <h2>Selected projects</h2>
              <a href={`${github}?tab=repositories`}>
                All repositories
                <Icon name="arrow" />
              </a>
            </div>
            <div className="cards">
              {projects.map(project => (
                <ProjectItem project={project} key={project.repo} />
              ))}
            </div>
          </section>
          <section id="experience" className="split">
            <h2 id="work">Experience</h2>
            <div>
              {experience.map(([period, title, company, detail]) => (
                <article key={company}>
                  <div className="heading">
                    <h3>{title}</h3>
                    <small>{period}</small>
                  </div>
                  <strong>{company}</strong>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </section>
          <section id="about" className="split">
            <h2>About me</h2>
            <div>
              <p>
                I’m a developer from Ukraine, now based in Calgary. I started
                out working on physical networks before moving into web
                development. These days I work across the stack, from React
                interfaces to PostgreSQL databases and Linux deployments.
              </p>
              <p>
                I have a bachelor’s degree in computer engineering and I’m
                studying network security through NPower Canada’s Network
                Security Professional program. I’ve completed Fortinet NSE 1 and
                NSE 2.
              </p>
              <p>
                Away from the keyboard, I shoot street photography, play piano
                and snowboard in the Rockies.
              </p>
              <dl id="stack">
                <dt>Frontend</dt>
                <dd>TypeScript, React, Next.js, Tailwind CSS</dd>
                <dt>Backend</dt>
                <dd>Node.js, Express, PostgreSQL, Prisma</dd>
                <dt>Infrastructure</dt>
                <dd>Linux, Docker, Nginx, GitHub Actions</dd>
              </dl>
            </div>
          </section>
          <section id="contact" className="split">
            <h2>Get in touch</h2>
            <div>
              <p>I’m open to roles in Calgary and remote work across Canada.</p>
              <div className="actions">
                <Action variant="primary" href={`mailto:${email}`}>
                  <Icon name="mail" />
                  {email}
                </Action>
                <Action href={github}>
                  <Icon name="github" />
                  {" "}
                  GitHub
                </Action>
              </div>
            </div>
          </section>
        </div>
      </main>
      <footer className="wrap">
        <small>© 2026 Serhii Buriak</small>
        <a href="#top">
          Back to top
          <Icon name="up" />
        </a>
      </footer>
    </div>
  );
}
