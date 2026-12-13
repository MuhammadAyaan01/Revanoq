import Link from 'next/link';
import { projectDecisions, projects, services } from './content';
import { Questions, Tiles } from './service-page';
import questions from './service-faq.json';
import './services-overview.css';

const capabilityDetails = [
  ['Plan', 'Strategy & planning', 'Clarify goals, audiences, content and website priorities.', 'agreed brief, page structure and priorities.', 'Explore strategy', 'plan'],
  ['Design', 'UX/UI design', 'Turn information into clear journeys and considered interfaces.', 'key flows, responsive page designs and interface states.', 'Explore UX/UI', 'design'],
  ['Build', 'Web development', 'Build the agreed experience around content, editing and core interactions.', 'responsive website, agreed integrations and handover.', 'Explore development', 'build'],
  ['Search', 'SEO', 'Help people and search engines understand what your business offers.', 'page priorities, on-page improvements and technical search foundations.', 'Explore SEO', 'search'],
  ['Grow', 'Ongoing improvement', 'Prioritise useful website changes after launch.', 'agreed care, content and improvement roadmap.', 'Explore ongoing support', 'improve'],
];

const stages = ['Discover', 'Structure', 'Design', 'Build & Check', 'Launch'];

const engagementOptions = [
  ['A complete website', 'Connect planning, design and development around an agreed website scope.', '/services/development'],
  ['A focused engagement', 'Address a defined strategy, UX/UI, development or search requirement.', '#capabilities'],
  ['An ongoing partnership', 'Plan continued care and improvements through a separate agreed engagement.', '/services/ongoing-improvement'],
];

export default function ServicesOverview() {
  return <div className="overview">
    <section className="wrap overview-hero" id="services-intro" aria-labelledby="services-heading">
      <div>
        <p className="overview-label">Services</p>
        <h1 id="services-heading"><span>Connected <span>expertise.</span></span> <span>One clear direction.</span></h1>
        <p className="overview-lead">Strategy, design, development and search — connected around what your business needs next.</p>
        <div className="actions">
          <Link href="/contact" className="button">Start a Project <span aria-hidden="true">→</span></Link>
          <Link href="/work" className="overview-text-link">Explore Work</Link>
        </div>
        <p className="overview-disciplines">Strategy · Experience · Build · Search · Growth</p>
      </div>
    </section>

    <section className="wrap overview-section overview-start" id="starting-points">
      <h2>Start with what needs to change.</h2>
      <Tiles items={[
        ['A clearer business story.', 'Make your services, expertise and next steps easier to understand.'],
        ['A better website experience.', 'Bring structure, design and development together around real user needs.'],
        ['Progress after launch.', 'Plan search, content and website improvements through an agreed next-step scope.'],
      ]}/>
    </section>

    <section className="wrap overview-section overview-capability-section" id="capabilities" aria-labelledby="capabilities-heading">
      <div className="overview-capability-intro">
        <h2 id="capabilities-heading">Five capabilities.<br/> One connected approach.</h2>
        <p>A complete website engagement or a focused piece of work, with a clear scope.</p>
      </div>
      <div className="overview-capabilities">
        {services.map((service, index) => {
          const [phase, name, description, output, link, art] = capabilityDetails[index];
          return <article key={service.id} className="overview-band" style={{
            '--capability-desktop-art': `url('/services-capabilities/${art}-desktop.webp')`,
            '--capability-tablet-art': `url('/services-capabilities/${art}-tablet.webp')`,
            '--capability-mobile-art': `url('/services-capabilities/${art}-mobile.webp')`,
          }}>
            <span className="overview-phase" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span>{phase}</span>
            <div className="overview-band-copy">
              <h3>{name}</h3>
              <p>{description}</p>
              <p className="overview-output"><strong>Possible outputs:</strong> {output}</p>
              <Link className="overview-arrow-link" href={'/services/' + service.id}>{link} <span aria-hidden="true">→</span></Link>
            </div>
          </article>;
        })}
      </div>
      <p className="overview-note">Deliverables are agreed for each engagement.</p>
    </section>

    <section className="wrap" id="coordinated-scope" aria-labelledby="coordinated-scope-heading">
      <div className="overview-scope dark">
        <div>
          <h2 id="coordinated-scope-heading">Different disciplines.<br/> One agreed direction.</h2>
          <p>Planning, design, development and search are coordinated around the same brief.</p>
          <p className="overview-ownership">Connected scope, clear ownership.</p>
        </div>
      </div>
    </section>

    <section className="wrap overview-section overview-options" id="engagements" aria-labelledby="engagements-heading">
      <h2 id="engagements-heading">The right scope<br/> for where you are.</h2>
      <div className="overview-options-grid">
        {engagementOptions.map(([title, description, href]) => (
          <article key={title}>
            <Link className="overview-option" href={href}>
              <h3>{title}</h3>
              <p>{description}{' '}<span className="overview-option-arrow" aria-hidden="true">→</span></p>
            </Link>
          </article>
        ))}
      </div>
    </section>

    <section className="wrap overview-section overview-projects" id="project-thinking" aria-labelledby="project-thinking-heading">
      <h2 id="project-thinking-heading">The thinking behind the work.</h2>
      <div className="overview-work">
        {projects.map(project => <Link href={'/work/' + project.id} key={project.id} data-project={project.id}>
          <img src={project.image} alt="" width="1265" height="712" loading="lazy"/>
          <h3>{project.name}</h3>
          <p>{projectDecisions[project.id]}</p>
        </Link>)}
      </div>
      <Link href="/work" className="overview-text-link overview-work-index">Explore selected work</Link>
    </section>

    <section className="wrap overview-section overview-process" id="delivery-process" aria-labelledby="delivery-process-heading">
      <div className="overview-process-inner">
        <h2 id="delivery-process-heading">A clear process.<br/> Shared decisions.</h2>
        <p>Defined milestones, clear feedback and an agreed next step.</p>
        <ol className="overview-timeline">{stages.map(name => (
          <li key={name}>{name}</li>
        ))}</ol>
      </div>
    </section>

    <section className="wrap overview-section overview-faq" id="services-faq" aria-labelledby="services-faq-heading">
      <h2 id="services-faq-heading">Before we define<br/> the scope.</h2>
      <Questions items={questions.services} firstOpen/>
    </section>

    <section className="wrap overview-enquiry" id="services-enquiry" aria-labelledby="services-enquiry-heading">
      <div className="overview-cta dark">
        <div>
          <h2 id="services-enquiry-heading">Let’s define the <span>right scope.</span></h2>
          <p>Tell us where your business is today and what needs to change.</p>
          <div className="actions">
            <Link href="/contact" className="button">Start a Project <span aria-hidden="true">→</span></Link>
            <Link href="/work" className="overview-text-link"><span>Explore Work</span><span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </section>
  </div>;
}
