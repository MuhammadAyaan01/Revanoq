import Link from 'next/link';
import SiteNavigation from './site-navigation';
import { homeTitle, siteUrl } from './search-metadata';
import './site.css';

export const metadata = {
  title: { default: homeTitle, template: '%s | REVANOQ' },
  ...(siteUrl && {metadataBase: new URL(siteUrl)}),
};

const links = [['Work','/work'],['Services','/services'],['About','/about']];
const headerLinks = [['Home','/'],...links];
export default function Layout({children}) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header dark"><div className="wrap mast">
      <Link href="/" className="logo" aria-label="REVANOQ home"><img src="/logo.png" alt="REVANOQ" /></Link>
      <SiteNavigation links={headerLinks}/>
    </div></header>
    <main id="main">{children}</main>
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-identity">
          <div className="footer-brand">
            <Link className="footer-logo" href="/" aria-label="REVANOQ home">
              <img src="/footer-wordmark.png" alt="REVANOQ" width="1393" height="223" loading="lazy"/>
            </Link>
            <p>Digital Growth Studio</p>
          </div>
          <p className="footer-reach">Working with businesses internationally.</p>
        </div>
        <nav aria-label="Footer">
          {[...links,['Contact','/contact'],['Privacy','/privacy']].map(([label,url])=><Link key={url} href={url}>{label}<span className="footer-chevron" aria-hidden="true"/></Link>)}
        </nav>
      </div>
    </footer>
  </body></html>;
}
