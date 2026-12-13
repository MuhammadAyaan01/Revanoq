const steps = [
  ['business', 'Business', 'Clarify the offer', 'and audience'],
  ['structure', 'Structure', 'Organise useful', 'information'],
  ['experience', 'Experience', 'Make content', 'clear and usable'],
  ['seo', 'SEO', 'Connect searches', 'to useful pages'],
  ['enquiry', 'Enquiry', 'Provide a clear', 'next step'],
];

export default function HomeJourney() {
  return (
    <section className="journey dark" id="connected-experience" aria-labelledby="journey-heading">
      <div className="wrap journey-layout">
        <div className="journey-intro">
          <h2 id="journey-heading">A clear path from<br className="journey-heading-break"/> business to enquiry.</h2>
        </div>
        <ol className="journey-list">
          {steps.map(([id, title, firstLine, secondLine]) => (
            <li key={id} className={`journey-step journey-step--${id}`}>
              <div className="journey-copy">
                <h3>{title}</h3>
                <p>{firstLine}<br className="journey-copy-break"/>{' '}{secondLine}</p>
              </div>
              <div
                className="journey-art"
                style={{ '--journey-tile': `url('/journey/${id}.webp')` }}
                aria-hidden="true"
              >
                <span/><span/><span/><span/>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
