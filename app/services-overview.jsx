import Link from 'next/link';
import { Action } from './components';
import { projectDecisions, projects, services } from './content';
import { Questions, Tiles } from './service-page';
import questions from './service-faq.json';

const capabilityDetails = [
  ['Plan', 'Clarify goals, audiences, content and website priorities.', 'Agreed brief, page structure and priorities.', 'Explore strategy', 'plan'],
  ['Design', 'Turn information into clear journeys and considered interfaces.', 'Key flows, responsive page designs and interface states.', 'Explore UX/UI', 'design'],
  ['Build', 'Build the agreed experience around content, editing and core interactions.', 'Responsive website, agreed integrations and handover.', 'Explore development', 'build'],
  ['Search', 'Help people and search engines understand what your business offers.', 'Page priorities, on-page improvements and technical search foundations.', 'Explore SEO', 'search'],
  ['Grow', 'Prioritise useful website changes after launch.', 'Agreed care, content and improvement roadmap.', 'Explore ongoing support', 'improve'],
];

const stages = [
  ['Discover', 'Agree goals and constraints.'],
  ['Structure', 'Organise pages and content.'],
  ['Design', 'Resolve the responsive experience.'],
  ['Build & Check', 'Develop and review the agreed work.'],
  ['Launch', 'Prepare release and handover.'],
];

export default function ServicesOverview() {
  return <div className="overview">
    <section className="wrap page-intro split overview-hero">
      <div>
        <p className="kicker">Services</p>
        <h1>Connected expertise. One clear direction.</h1>
        <p>Strategy, design, development and search — connected around what your business needs next.</p>
        <div className="actions"><Action/><Link href="/work">Explore Work ↗</Link></div>
        <p className="overview-disciplines">Strategy · Experience · Build · Search · Growth</p>
      </div>
      <img src="/services-overview-hero.webp" alt="" width="417" height="307" />
    </section>

    <section className="wrap section overview-section">
      <h2>Start with what needs to change.</h2>
      <Tiles items={[
        ['A clearer business story.', 'Make your services, expertise and next steps easier to understand.'],
        ['A better website experience.', 'Bring structure, design and development together around real user needs.'],
        ['Progress after launch.', 'Plan search, content and website improvements through an agreed next-step scope.'],
      ]}/>
    </section>

    <section className="wrap section overview-section">
      <h2>Five capabilities. One connected approach.</h2>
      <p>A complete website engagement or a focused piece of work, with a clear scope.</p>
      <div className="overview-capabilities">
        {services.map((service, index) => {
          const [phase, description, output, link, art] = capabilityDetails[index];
          return <article key={service.id}>
            <span className="overview-phase"><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span> {phase}</span>
            <div>
              <h3>{service.name}</h3>
              <p>{description}</p>
              <p><strong>Possible outputs.</strong> {output}</p>
              <Link href={'/services/' + service.id}>{link} ↗</Link>
            </div>
            <img src={'/services-overview-' + art + '.webp'} alt="" width="360" height="120" loading="lazy"/>
          </article>;
        })}
      </div>
      <p className="overview-note">Deliverables are agreed for each engagement.</p>
    </section>

    <section className="wrap overview-scope dark">
      <div>
        <h2>Different disciplines. One agreed direction.</h2>
        <p>Planning, design, development and search are coordinated around the same brief.</p>
        <p>Connected scope, clear ownership.</p>
      </div>
    </section>

    <section className="wrap section overview-section">
      <h2>The right scope for where you are.</h2>
      <Tiles items={[
        ['A complete website', 'Connect planning, design and development around an agreed website scope.'],
        ['A focused engagement', 'Address a defined strategy, UX/UI, development or search requirement.'],
        ['An ongoing partnership', 'Plan continued care and improvements through a separate agreed engagement.'],
      ]}/>
    </section>

    <section className="wrap section overview-section">
      <h2>The thinking behind the work.</h2>
      <div className="overview-work">
        {projects.map(project => <Link href={'/work/' + project.id} key={project.id}>
          <img src={project.image} alt="" width="1265" height="712" loading="lazy"/>
          <div><h3>{project.name}</h3><p>{projectDecisions[project.id]}</p></div>
        </Link>)}
      </div>
      <Link href="/work">Explore selected work ↗</Link>
    </section>

    <section className="wrap section overview-section overview-process">
      <h2>A clear process. Shared decisions.</h2>
      <p>Defined milestones, clear feedback and an agreed next step.</p>
      <ol className="timeline">{stages.map(([name, description]) => <li key={name}><h3>{name}</h3><p>{description}</p></li>)}</ol>
    </section>

    <section className="wrap section overview-section overview-faq">
      <h2>Before we define the scope.</h2>
      <Questions items={questions.services} firstOpen/>
    </section>

    <section className="wrap section overview-section">
      <div className="shared-cta overview-cta">
        <div>
          <h2>Let’s define the right scope.</h2>
          <p>Tell us where your business is today and what needs to change.</p>
          <div className="actions"><Action/><Link href="/work">Explore Work ↗</Link></div>
        </div>
      </div>
    </section>
  </div>;
}
