import Link from 'next/link';
import {Action} from './components';
import {process,services} from './content';
import {servicePages} from './service-sections';
import questions from './service-faq.json';

export function Tiles({items,icons}) {
  return <div className="tiles">{items.map(([title,copy],i)=><article key={title}>{icons?.[i]&&<span className="material-icon"><img src={'/icons/'+icons[i]+'.svg'} alt="" width="36" height="36"/></span>}<div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>;
}

export function Timeline() {
  return <ol className="timeline">{process.map(([title,copy])=><li key={title}><h3>{title}</h3><p>{copy}</p></li>)}</ol>;
}

export function Questions({items,firstOpen=false}) {
  return <div className="faq">{items.map(([question,answer],index)=><details key={question} open={firstOpen&&index===0}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
}

const queue = [['Update a service page','The offer has changed','Agree content'],['Check an enquiry link','The route needs checking','Review and scope'],['Review a landing page','Information could be clearer','Inspect available evidence']];
const journeyArt = ['services','details','contact'];
const handoverItems = [['Responsive page designs','experience'],['Reusable components','layers'],['Interaction and state notes','target'],['Agreed assets and handover','content-page']];

function Chapter({service,title,content,style}) {
  const dark = style==='dark'||content==='strategy-brief'||content==='seo-work'||content==='work-queue';
  return <section className={dark?'chapter dark chapter-dark':'chapter'}><div className="wrap section">
    <h2>{title}</h2>
    {content==='faq'?<Questions items={questions[service.id]||[]}/>:
      content==='timeline'?<Timeline/>:
      content==='related'?<div className="tiles">{services.filter(item=>['ux-ui','development','seo'].includes(item.id)).map(item=><article key={item.id}><Link href={'/services/'+item.id}>{item.name} ↗</Link></article>)}</div>:
      content==='bilotta'?<div className="split chapter-content"><div><h3>Bilotta Traders</h3><p>Product categories, transaction guidance and enquiry brought into one clear journey.</p><Link href="/work/bilotta">View project ↗</Link></div><img src="/bilotta/bilotta-home.jpg" alt="Bilotta Traders website" width="1265" height="712" loading="lazy"/></div>:
      content==='strategy-brief'?<div className="split chapter-content"><ul className="plain-items">{['Agreed website brief','Page and content structure','Priorities and scope boundaries','Recommended next steps'].map(item=><li key={item}>{item}</li>)}</ul><figure className="chapter-figure"><img src="/strategy-brief.webp" alt="Illustrated website brief with goals, priority pages, scope and next steps" width="369" height="221" loading="lazy"/><figcaption>Illustrative planning document</figcaption></figure></div>:
      content==='visitor-journey'?<><p>Help visitors move from understanding your offer to taking the next step.</p><div className="visitor-journey">{['Explore a service','Understand the details','Make an enquiry'].map((step,i)=><figure key={step}><img src={'/ux-journey-'+journeyArt[i]+'.webp'} alt="" width="418" height="299" loading="lazy"/><figcaption>{step}</figcaption></figure>)}</div><p className="example-caption">Illustrative visitor journey</p></>:
      content==='handover'?<div className="split chapter-content"><div><p>A clear handover connects the agreed experience with development.</p><ul className="handover-list">{handoverItems.map(([label,icon])=><li key={label}><span className="material-icon"><img src={'/icons/'+icon+'.svg'} alt="" width="26" height="26"/></span>{label}</li>)}</ul><p>Deliverables are defined for each engagement.</p></div><figure className="chapter-figure"><img src="/ux-handover.webp" alt="" width="831" height="563" loading="lazy"/><figcaption>Illustrative handover document</figcaption></figure></div>:
      content==='seo-work'?<><Tiles items={ [['Understand','Agree page priorities and an actionable scope.'],['Implement','Make the agreed content and technical changes.'],['Review','Check available evidence and define the next useful work.']] } icons={['search-page','layers','refresh']}/><div className="chapter-output"><h3>What you receive</h3><p>{service.output}</p><p>The proposal defines the work and reporting included.</p></div></>:
      content==='work-queue'?<><Tiles items={ [['Prioritise','Agree the useful next work.'],['Deliver','Make the scoped changes.'],['Review','Check the work and revisit priorities.']] }/><div className="work-queue">{queue.map(([request,reason,next])=><dl key={request}><div><dt>Request</dt><dd>{request}</dd></div><div><dt>Why it matters</dt><dd>{reason}</dd></div><div><dt>Next step</dt><dd>{next}</dd></div></dl>)}</div><p>Illustrative work queue</p></>:
      content==='points'?<Tiles items={service.points} icons={style}/>:
      Array.isArray(content[0])?<div className={typeof style==='string'?style:''}><Tiles items={content} icons={Array.isArray(style)?style:undefined}/></div>:
      <ul className="chapter-content">{content.map(line=><li key={line}>{line}</li>)}</ul>}
  </div></section>;
}

export default function ServicePage({service}) {
  const page = servicePages[service.id];
  return <>
    <section className="dark service-hero"><div className="wrap page-intro split"><div><p className="kicker"><Link href="/services">Services</Link> / {service.name}</p><h1>{page.title}</h1><p>{page.intro}</p><div className="actions"><Action/><Action href={service.id==='development'?"/work":"/services"} secondary>{service.id==='development'?'Explore Work':'Explore Services'}</Action></div></div><figure className="service-hero-art"><img src={'/'+page.art+'.webp'} alt=""/>{page.caption&&<figcaption>{page.caption}</figcaption>}</figure></div></section>
    {page.sections.map(([title,content,style])=><Chapter key={title} service={service} title={title} content={content} style={style}/>)}
    <section className="dark finale"><div className="wrap section"><h2>{service.id==='development'?'Let’s build the right next step.':'Tell us what comes next.'}</h2><div className="actions"><Action/><Action href="/services" secondary>Explore Services</Action></div></div></section>
  </>;
}