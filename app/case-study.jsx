import Link from 'next/link';
import cases from './case-sections.json';
import {ProjectCta} from './components';

export default function CaseStudy({project}) {
  return <div className="case-study">{cases[project.id].map(({id,nodes,scope,liveUrl},index)=>{
    const titles = nodes.filter(node=>node.kind==='h1'||node.kind==='h2');
    const lead = nodes.find(node=>node.kind==='p');
    const label = nodes.find(node=>node.kind==='label');
    const figures = nodes.flatMap((node,i)=>node.kind==='image'?[[node,nodes[i+1]?.kind==='figcaption'?nodes[i+1].text:null]]:[]);
    const details = nodes.flatMap((node,i)=>node.kind==='h3'?[[node.text,nodes[i+1]?.kind==='p'?nodes[i+1].text:null]]:[]);
    const paragraphs = nodes.filter((node,i)=>node.kind==='p'&&node!==lead&&nodes[i-1]?.kind!=='h3');
    const images = figures.map(([asset,caption])=><figure key={asset.src}><img src={'/'+project.id+'/'+asset.src} alt={asset.text} width={asset.width} height={asset.height} loading={index?'lazy':'eager'}/>{caption&&<figcaption>{caption}</figcaption>}</figure>);
    return <section className={'wrap case-section '+(index?'section':'page-intro')} key={id} id={id}>
      {index===0?<p className="kicker"><Link href="/work">Work</Link> / {project.name}</p>:label&&<p className="kicker">{label.text}</p>}
      <div className={index?'case-lead':''}>{titles.map(({kind:Heading,text})=><Heading key={text}>{text}</Heading>)}{lead&&<p>{lead.text}</p>}</div>
      {index===0&&<dl className="case-meta">
        <div><dt>Sector</dt><dd>{project.sector}</dd></div>
        <div><dt>Delivery</dt><dd>UI/UX design · Development</dd></div>
      </dl>}
      {scope ? <div className="case-delivery">
        <div>
          {details.map(([title,copy])=><div key={title}><h3>{title}</h3><p>{copy}</p></div>)}
          <dl className="case-scope">{scope.map(([label,copy])=><div key={label}><dt>{label}</dt><dd>{copy}</dd></div>)}</dl>
          <a className="case-live-link" href={liveUrl} target="_blank" rel="noreferrer">Visit {project.name} <span aria-hidden="true">↗</span><span className="visually-hidden"> (opens in a new tab)</span></a>
        </div>
        {images}
      </div> :
        <>{figures.length>0&&<div className={figures.length>1?'case-gallery two':'case-gallery'}>{images}</div>}
        {details.length>0&&<div className="case-insights">{details.map(([title,copy])=><div key={title}><h3>{title}</h3><p>{copy}</p></div>)}</div>}{paragraphs.map(({text},i)=><p className="measure" key={i}>{text}</p>)}</>}
    </section>;
  })}<ProjectCta/></div>;
}
