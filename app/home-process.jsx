import Link from 'next/link';
import { process } from './content';
import './home-process.css';

const milestones = ['Launch', 'Maintain', 'Content & SEO', 'Improve'];

export function HomeProcess() {
  return (
    <section className="wrap section home-process" id="process" aria-labelledby="process-heading">
      <h2 id="process-heading">A clear, collaborative process from idea to launch.</h2>
      <ol className="home-process-steps">
        {process.map(([title, copy], index) => (
          <li key={title}>
            <h3><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</h3>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function BeyondLaunch() {
  return (
    <section className="wrap" id="beyond-launch" aria-labelledby="beyond-launch-heading">
      <div className="beyond-launch dark">
        <div className="beyond-copy">
          <h2 id="beyond-launch-heading">Launch is not the finish line.</h2>
          <p>Keep your website useful, relevant and improving over time.</p>
        </div>
        <div className="beyond-chart">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="beyond-path-signal">
                <stop stopColor="var(--lime)" stopOpacity="0"/>
                <stop offset=".12" stopColor="var(--lime)"/>
                <stop offset=".94" stopColor="var(--lime)"/>
                <stop offset="1" stopColor="var(--lime)" stopOpacity=".65"/>
              </linearGradient>
            </defs>
            <path className="beyond-path-wide" d="M0 87 C6 83 11 76 16 76 C23 76 28 63 39 60 C47 58 53 46 63 42 C72 39 78 26 88 23 Q94 21 100 20"/>
            <path className="beyond-path-narrow" d="M18 88 Q21 75 23 62 Q26 49 28 36 Q31 23 33 10"/>
          </svg>
          <ol>
            {milestones.map(label => <li key={label}><span>{label}</span></li>)}
          </ol>
        </div>
        <Link className="button beyond-action" href="/services/ongoing-improvement">
          Explore ongoing support <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
