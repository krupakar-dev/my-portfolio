import AboutPreview from "../components/home/AboutPreview";
import CertificationsPreview from "../components/home/CertificationsPreview";
import ContactCTA from "../components/home/ContactCTA";
import EducationPreview from "../components/home/EducationPreview";
import ExperiencePreview from "../components/home/ExperiencePreview";
import Hero from "../components/home/Hero";
import ProjectsPreview from "../components/home/ProjectsPreview";
import SkillsPreview from "../components/home/SkillsPreview";

export default function Home() {
  return (
    <div className="home-surface">
      <Hero />
      <AboutPreview />
      <EducationPreview />
      <SkillsPreview />
      <ExperiencePreview />
      <ProjectsPreview />
      <CertificationsPreview />
      <ContactCTA />
    </div>
  );
}
