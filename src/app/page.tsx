import Nav from "@/components/nav";
import Hero from "@/components/hero";
import About from "@/components/about";
import ExperienceTimeline from "@/components/experience-timeline";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Research from "@/components/research";
import Education from "@/components/education";
import Achievements from "@/components/achievements";
import Certifications from "@/components/certifications";
import GithubShowcase from "@/components/github-showcase";
import Resume from "@/components/resume";
import Contact from "@/components/contact";
import FAQ from "@/components/faq";
import FutureGoals from "@/components/future-goals";
import BlogPlaceholder from "@/components/blog-placeholder";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <div className="aurora-bg" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <ExperienceTimeline />
        <Skills />
        <Projects />
        <Research />
        <Education />
        <Achievements />
        <Certifications />
        <GithubShowcase />
        <Resume />
        <Contact />
        <FAQ />
        <FutureGoals />
        <BlogPlaceholder />
      </main>
      <Footer />
    </>
  );
}
