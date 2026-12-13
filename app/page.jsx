import Link from 'next/link';
import { WorkCards } from './components';
import { Questions } from './service-page';
import HomeJourney from './home-journey';
import { BeyondLaunch, HomeProcess } from './home-process';
import { faq, projects, services } from './content';
import { homeDescription, pageMetadata } from './search-metadata';

export const metadata = pageMetadata({path: '/', description: homeDescription});

const capabilityArt = ['plan','design','build','seo','improve'];
const capabilityLabels = [[465,522],[776,482],[1075,452],[1363,405],[1693,339]];

export default function Home() {
  return <>
    <div className="home-opening">
      <section className="dark home-hero">
        <picture className="home-hero-scene">
          <source media="(min-width:981px)" srcSet="/home-q-desktop.jpeg" width="1820" height="724"/>
          <source media="(min-width:601px)" srcSet="/home-q-tablet.webp" width="1380" height="724"/>
          <img src="/home-q-mobile.webp" alt="" width="1100" height="724" fetchPriority="high"/>
        </picture>
        <div className="wrap home-hero-inner"><div className="home-hero-copy">
          <h1>Designed to<br/>perform.<br/>Built to grow.</h1>
          <p>Strategy, design, development and SEO.</p>
          <div className="actions">
            <Link href="/contact" className="button">Start a Project <span aria-hidden="true">→</span></Link>
            <Link href="/work" className="button secondary">Explore Work</Link>
          </div>
        </div></div>
      </section>
      <section className="proof"><div className="wrap">
        <p>Selected project experience</p>
        <div className="proof-links">{projects.map(project=><Link key={project.id} href={'/work/'+project.id}>{project.name}</Link>)}</div>
      </div></section>
    </div>
    <section className="wrap section home-selected-work"><h2>Selected work</h2><WorkCards variant="home"/></section>
    <HomeJourney/>
    <section className="wrap section home-capabilities" id="connected-expertise"><h2>Connected expertise. <br/>One clear direction.</h2>
      <div className="capability-art" aria-hidden="true">
        <img src="/capabilities-five-planes.webp" alt="" width="2098" height="749" loading="lazy"/>
        <svg viewBox="0 0 2098 749" focusable="false">
          <defs><linearGradient id="capability-signal"><stop stopColor="#c7ff3d" stopOpacity="0"/><stop offset=".2" stopColor="#c7ff3d"/><stop offset=".86" stopColor="#c7ff3d"/><stop offset="1" stopColor="#c7ff3d" stopOpacity="0"/></linearGradient></defs>
          <path d="M195 625 C360 626 430 574 618 567 S1014 522 1230 489 S1700 350 1860 384 Q1970 394 2060 440" fill="none" stroke="url(#capability-signal)" strokeWidth="8"/>
          {services.map((service,index)=><text key={service.id} x={capabilityLabels[index][0]} y={capabilityLabels[index][1]} textAnchor="middle">{service.short}</text>)}
        </svg>
      </div>
      <ol className="capabilities">{services.map((service, index)=><li key={service.id}>
        <Link href={'/services/'+service.id}>
          <h3><span className="capability-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{service.short}</h3>
          <p>{service.description}</p>
          <picture className="capability-thumb">
            <source media="(min-width:601px) and (max-width:980px)" srcSet={'/home-capability-'+capabilityArt[index]+'.webp'}/>
            <img alt="" width="700" height="280" loading="lazy"/>
          </picture>
        </Link>
      </li>)}</ol>
    </section>
    <HomeProcess/>
    <BeyondLaunch/>
    <section className="home-studio" id="studio-approach" aria-labelledby="studio-approach-heading">
      <div className="wrap">
        <div className="home-studio-layout">
          <picture className="home-studio-art">
            <source media="(min-width: 981px)" srcSet="/studio-blueprint-portrait.webp"/>
            <img src="/studio-blueprint-landscape.webp" width="1728" height="910" alt="" loading="lazy" decoding="async"/>
          </picture>
          <div className="home-studio-copy">
            <h2 id="studio-approach-heading">One connected<br/> approach. Clear<br/> accountability.</h2>
            <p>Strategy, design, development and SEO planned around your business.</p>
            <ul role="list">
              <li>Clear milestones</li>
              <li>Defined scope</li>
              <li>Consistent communication</li>
            </ul>
            <Link href="/about">About the studio <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </section>
    <section className="home-faq" id="fit-and-faq" aria-labelledby="fit-heading">
      <div className="wrap home-faq-layout">
        <div className="home-faq-intro">
          <h2 id="fit-heading">A good fit starts<br/> with the right<br/> conversation.</h2>
          <p>For businesses ready to improve their digital presence.</p>
        </div>
        <Questions items={faq} firstOpen/>
      </div>
    </section>
    <section className="dark home-finale" id="project-enquiry" aria-labelledby="project-enquiry-heading">
      <picture className="home-finale-art" aria-hidden="true">
        <source media="(max-width: 600px)" srcSet="/enquiry-scene-mobile.webp"/>
        <source media="(max-width: 980px)" srcSet="/enquiry-scene-tablet.webp"/>
        <img src="/enquiry-scene-desktop.webp" width="1983" height="793" alt="" loading="lazy" decoding="async"/>
      </picture>
      <div className="wrap home-finale-inner">
        <div className="home-finale-copy">
          <h2 id="project-enquiry-heading">Your next<br/>chapter<br/>starts here.</h2>
          <p>Tell us about your business and what needs to change.</p>
          <div className="actions">
            <Link href="/contact" className="button">Start a Project <span aria-hidden="true">→</span></Link>
            <Link href="/work" className="button secondary">Explore Work</Link>
          </div>
          <p className="home-finale-note">Share your goals. We’ll review the scope and discuss the next step.</p>
        </div>
      </div>
    </section>
  </>;
}
