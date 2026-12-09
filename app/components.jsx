import Link from 'next/link';
import { projects } from './content';

const selectedWorkDescriptions = {
  bilotta: 'A trading website that helps buyers browse commodities, understand the transaction process and enquire about a specific product.',
  shining: 'A website for Dubai holiday and monthly stays that helps guests explore accommodation and share what they need before discussing available options.',
  edukick: 'A website that helps players and families compare football academies, find programs that fit and enquire with their chosen program already selected.',
};

export function Action({href='/contact',children='Start a Project',secondary=false}) {
  return <Link className={secondary?'button secondary':'button'} href={href}>{children}<span aria-hidden="true">↗</span></Link>;
}
export function WorkCards({variant}) {
  const home = variant === 'home';
  return <div className={home?'home-work':'work-grid'}>{projects.map(project=><article key={project.id}>
    <Link className={home ? 'home-work-preview' : undefined} href={'/work/'+project.id}><img src={project.image} alt={project.name+' website'} width="1265" height="712" loading="lazy"/></Link>
    <div>
      {home && <p className="work-discipline">UX/UI + Development</p>}
      <h3><Link href={'/work/'+project.id}>{project.name}</Link></h3>
      <p>{home ? selectedWorkDescriptions[project.id] : project.summary}</p>
      <Link className={home?'project-button':undefined} href={'/work/'+project.id} aria-label={home ? 'View project: ' + project.name : undefined}>
        {home?'View project':'Explore project'} <span aria-hidden="true">{home?'→':'↗'}</span>
      </Link>
    </div>
  </article>)}</div>;
}
export function ProjectCta() {
  return <section className="wrap section"><div className="shared-cta"><h2>Have a project in mind?</h2><Action/></div></section>;
}
export function EditorialList({items}) {
  return <div className="editorial-list">{items.map(([title,description])=><div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>;
}
