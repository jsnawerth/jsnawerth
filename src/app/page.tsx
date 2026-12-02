import { AnimatedHero } from "@/components/AnimatedHero";
import { ContactForm } from "@/components/ContactForm";
import { ProjectCard } from "@/components/ProjectCard";
import { SiteNav } from "@/components/SiteNav";
import { projects } from "@/data/projects";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      <AnimatedHero />
      <SiteNav />
      <main>
        <div className="separator" />
        <section id="about-me">
          <div className="container">
            <article className="about-me">
              <h2 className="title">About Me</h2>
              <p>
                Hello there, my name is Jerry Nawerth, and I am a freelance{" "}
                <span>Full Stack Engineer</span> residing in Italy. I approach each project with
                enthusiasm, dedicating myself to delivering exceptional results beyond the expected
                100%. My interest in technology and computers began at a young age, and my curiosity
                about how things worked ignited my passion for Full Stack Engineering.
                <br />
                <br />I am committed to continuing my professional growth and development as a Full
                Stack Engineer. If you keep scrolling, you can find a showcase of my previous work
                and projects. I look forward to collaborating with you on your next project!
              </p>
            </article>
          </div>
        </section>
        <div className="separator" />
        <section id="skills" className="bgColor">
          <div className="container">
            <article className="skills">
              <h2 className="title">Programing Languages &amp; Tools</h2>
              <ul className="icons">
                <li>
                  <i className="devicon-css3-plain" />
                </li>
                <li>
                  <i className="devicon-html5-plain" />
                </li>
                <li>
                  <i className="devicon-javascript-plain" />
                </li>
                <li>
                  <i className="devicon-nodejs-plain" />
                </li>
                <li>
                  <i className="devicon-vscode-plain" />
                </li>
                <li>
                  <i className="devicon-git-plain" />
                </li>
                <li>
                  <i className="devicon-github-original" />
                </li>
                <li>
                  <i className="devicon-wordpress-plain" />
                </li>
                <li>
                  <i className="devicon-illustrator-plain" />
                </li>
                <li>
                  <i className="devicon-photoshop-plain" />
                </li>
              </ul>
              <h2 className="title">Workflow</h2>
              <ul className="workflow">
                <li>- Responsive Design -</li>
                <li>- Cross Browser Testing &amp; Debugging -</li>
                <li>- Cross Functional Teams -</li>
                <li>- Agile Development &amp; Scrum -</li>
              </ul>
            </article>
          </div>
        </section>
        <div className="separator" />
        <section id="projects">
          <div className="container">
            <article className="p-100">
              <h2 className="title">My Projects</h2>
              <div className="projects">
                {projects.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
              </div>
            </article>
          </div>
        </section>
        <div className="separator" />
        <section className="bgColor">
          <div className="container">
            <article className="freelance d-flex">
              <h2 className="title">I&apos;m Available for freelancing</h2>
              <p>
                I am currently available for freelance work, and I welcome any ideas or projects
                that you may have. Please feel free to reach out to me with the details of your
                project, and I will be happy to follow up with you and answer any questions that you
                may have.
                <br />
                <br />I look forward to the possibility of working with you and contributing to
                your project&apos;s success. Thank you for considering my services.
              </p>
              <a href="#contact">
                <button type="button">
                  <span>Contact me</span>
                </button>
              </a>
            </article>
          </div>
        </section>
        <div className="separator" />
        <section id="contact">
          <div className="container contact">
            <h2 className="title">Contact me</h2>
            <article className="d-flex contact-in">
              <Image
                src="/resources/img/contact.jpg"
                alt=""
                width={7360}
                height={4912}
              />
              <ContactForm />
            </article>
          </div>
        </section>
      </main>
      <div className="separator" />
      <footer>
        <p>
          &copy; Copyright Jerry Nawerth. All Rights Reserved
          <br />
          Designed by Jerry Nawerth
        </p>
      </footer>
    </>
  );
}
