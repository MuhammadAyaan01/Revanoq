import Link from 'next/link';

export default function NotFound() {
  return <section className="not-found">
    <div className="wrap page-intro">
      <h1>This page isn’t here.</h1>
      <p>Try the homepage or explore our work.</p>
      <div className="actions"><Link className="button" href="/">Home</Link><Link className="button utility-secondary" href="/work">View Work</Link></div>
    </div>
    <img src="/not-found-art.webp" alt="" width="465" height="222"/>
  </section>;
}
