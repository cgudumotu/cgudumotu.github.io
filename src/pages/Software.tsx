import { usePageTitle } from '../hooks/usePageTitle';
import { projects } from '../data/content';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

/**
 * /software — sarshar.dev's "software" heading, Carol's strongest suit:
 * uqcalibrate first (it IS pip-installable software), then the rest.
 * Open source where public; architecture + outcomes where not.
 */
export default function Software() {
  usePageTitle('Software');

  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading
          code="software"
          title="Software"
          lead="Open-source uncertainty tooling, a corrected-and-reproducible thesis, and the tools I build along the way."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
