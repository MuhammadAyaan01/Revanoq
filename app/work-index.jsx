import Link from 'next/link';
import { ProjectCta } from './components';
import { projectDecisions, projects } from './content';

export default function WorkIndex() {
  return <>
    <section className="wrap page-intro work-intro">
      <h1>Work with purpose.</h1>
      <p>Selected website design and development experience.</p>
    </section>
    <div className="wrap work-index">
      {projects.map((project, index) => {
        const href = '/work/' + project.id;
        return <article key={project.id}>
          <div className="work-preview">
            <img src={project.image} alt={project.name + ' website'} width="1265" height="712" loading={index > 0 ? 'lazy' : 'eager'} />
          </div>
          <div className="work-index-copy">
            <h2>{project.name}</h2>
            <p className="work-discipline">UI/UX + Development</p>
            <p>{projectDecisions[project.id]}</p>
            <Link href={href} className="project-button" aria-label={'View project: ' + project.name}>View project <span aria-hidden="true">↗</span></Link>
          </div>
        </article>;
      })}
    </div>
    <ProjectCta/>
  </>;
}
