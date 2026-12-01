import { usePageTitle } from '../hooks/usePageTitle';
import { experience } from '../data/content';
import SectionHeading from '../components/SectionHeading';
import Timeline from '../components/Timeline';

/** /engineering — the industry roles (owner request, spec 009). */
export default function Engineering() {
  usePageTitle('Engineering');

  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading code="engineering" title="Engineering" />
        <div className="max-w-3xl">
          <Timeline items={experience} />
        </div>
      </div>
    </section>
  );
}
