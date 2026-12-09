import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EditorialList, ProjectCta, WorkCards } from '../components';
import { projects, services } from '../content';
import Enquiry from '../enquiry';
import CaseStudy from '../case-study';
import ServicePage, { Tiles } from '../service-page';
import ServicesOverview from '../services-overview';
import WorkIndex from '../work-index';
import PrivacyNotice from '../privacy-notice';
import { pageMetadata, searchPages, serviceDescriptions } from '../search-metadata';

export const dynamicParams = false;
export function generateStaticParams() {
  return [...Object.keys(searchPages).map(key=>[key]), ...services.map(item=>['services',item.id]), ...projects.map(item=>['work',item.id])].map(route=>({route}));
}

function getPage(route) {
  const [section,id] = route;
  if (route.length === 1 && Object.hasOwn(searchPages, section)) return {section};
  if (route.length !== 2) return null;
  const item = (section === 'services' ? services : section === 'work' ? projects : []).find(entry=>entry.id === id);
  return item ? {section,item} : null;
}
export async function generateMetadata({params}) {
  const {route} = await params;
  const page = getPage(route);
  if (!page) return {};

  const {section, item} = page;
  const [title, description] = item
    ? section === 'work' ? [item.name + ' Case Study', item.summary] : [item.name, serviceDescriptions[item.id]]
    : searchPages[section];
  return pageMetadata({path: '/' + route.join('/'), title, description, index: section !== 'privacy'});
}

export default async function Page({params}) {
  const page = getPage((await params).route);
  if (!page) notFound();
  const {section,item} = page;
  if (item && section === 'work') return <CaseStudy project={item}/>;
  if (item) return <ServicePage service={item}/>;
  if (section === 'services') return <ServicesOverview/>;
  if (section === 'work') return <WorkIndex/>;
  if (section === 'about') return <>
    <section className="wrap page-intro split"><div><p className="kicker">About / Studio</p><h1>One connected approach. Clear accountability.</h1><p>REVANOQ is a digital growth studio connecting strategy, design, development and search.</p></div><img src="/studio-blueprint-landscape.webp" alt="" width="1728" height="910"/></section>
    <section className="wrap section overview-section"><h2>The thinking behind the work.</h2><Tiles items={[['Clarity before complexity','Understand the business and the decisions the website needs to support.'],['Craft with purpose','Make structure, design and technical choices serve the experience.'],['Progress beyond launch','Plan useful care and improvement through an agreed next engagement.']]}/></section>
    <section className="wrap section split overview-section studio-delivery">
      <div><h2>The right expertise for the scope.</h2><p className="studio-responsibilities">Connected delivery.<br/>Defined responsibilities.</p></div>
      <div><p>Design and development form the core. Where a project needs additional expertise, specialist involvement is agreed around the work.</p><p>The scope sets out what’s included, who is responsible and which decisions need your input.</p><Link href="/services">Explore our services ↗</Link></div>
    </section>
    <section className="wrap section overview-section"><h2>Clear decisions. Visible progress.</h2><p>A good working relationship makes space for focused feedback and shared decisions.</p><EditorialList items={[['A defined scope','Agree priorities and boundaries. Review changes before proceeding.'],['Clear review points','Use agreed milestones to review direction and approve key decisions.'],['Consistent communication','Keep questions, responsibilities and next actions visible.']]}/></section>
    <section className="wrap section"><h2>The approach, in real work.</h2><WorkCards/></section><ProjectCta/>
  </>;
  if (section === 'contact') return <section className="wrap page-intro split contact">
    <div>
      <p className="kicker">Contact</p><h1>Tell us what comes next.</h1>
      <p>Share your business, your goals and the work you have in mind.</p>
      <picture>
        <source media="(max-width:600px)" srcSet="/contact-curve-mobile.webp" width="481" height="41"/>
        <source media="(max-width:980px)" srcSet="/contact-curve-tablet.webp" width="574" height="41"/>
        <img src="/contact-curved-path.webp" alt="" width="1942" height="809"/>
      </picture>
    </div>
    <Enquiry/>
    <div className="contact-next"><h2>What happens next</h2><Tiles items={[
      ['Review your brief','We’ll read through your goals and requirements.'],
      ['Discuss fit and scope','We’ll explore the right approach with you.'],
      ['Agree the next step','We’ll confirm how to move forward together.'],
    ]} icons={['content-page','enquiry','target']}/></div>
  </section>;
  return <PrivacyNotice/>;
}
