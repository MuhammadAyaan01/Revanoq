import Link from 'next/link';

export default function PrivacyNotice() {
  return <div className="wrap page-intro privacy-layout">
    <h1>Privacy notice</h1>
    <p>The full privacy notice is being prepared.</p>
    <div>
      <section>
        <h2>Who is responsible</h2>
        <p>This website is for REVANOQ, a digital growth studio.</p>
      </section>
      <section>
        <h2>Information you provide</h2>
        <p>The project enquiry form asks for your name, email, the services you need and a project brief. Company, website, budget and timeline are optional.</p>
      </section>
      <section>
        <h2>How enquiries are handled</h2>
        <p>The form is designed to share your project brief with REVANOQ so the studio can review it and discuss scope and next steps.</p>
      </section>
      <section>
        <h2>Services and retention</h2>
        <p>Details about the services used to handle enquiries and how long information is kept will be included in the full notice.</p>
      </section>
      <section>
        <h2>Contact and choices</h2>
        <p>A privacy contact and details about your choices will be provided in the full notice. Please avoid including confidential information in a <Link href="/contact">project enquiry</Link>.</p>
      </section>
    </div>
  </div>;
}
