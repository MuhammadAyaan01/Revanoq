'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SiteNavigation({ links }) {
  const pathname = usePathname();
  const menu = useRef(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 981px)');
    const closeOnDesktop = event => {
      if (event.matches) menu.current?.close();
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  function openMenu() {
    menu.current.showModal();
    setExpanded(true);
  }

  function closeMenu() {
    menu.current?.close();
  }

  function navigationLinks(onNavigate) {
    return links.map(([label, href]) => {
      const exact = pathname === href;
      const active = exact || (href !== '/' && pathname?.startsWith(href + '/'));
      return <Link key={href} href={href} aria-current={exact ? 'page' : undefined}
        data-active={active ? '' : undefined} onNavigate={onNavigate}>
        <span>{label}</span>
        {onNavigate && <span className="menu-link-arrow" aria-hidden="true">↗</span>}
      </Link>;
    });
  }

  const contactCurrent = pathname === '/contact' ? 'page' : undefined;

  return <>
    <nav className="header-links" aria-label="Main navigation">
      {navigationLinks()}
      <Link className="button" href="/contact" aria-current={contactCurrent}>Start a Project</Link>
    </nav>
    <div className="compact-header-actions">
      <Link className="button tablet-project" href="/contact" aria-current={contactCurrent}>Start a Project</Link>
      <button type="button" className="menu-toggle" aria-haspopup="dialog" aria-controls="site-menu"
        aria-label="Open menu" aria-expanded={expanded} onClick={openMenu}>
        <span className="menu-icon" aria-hidden="true"><span/><span/><span/></span>
      </button>
    </div>
    <dialog id="site-menu" className="site-menu" aria-label="Site menu" ref={menu}
      onClose={() => setExpanded(menu.current.open)}>
      <div className="wrap menu-bar">
        <Link href="/" className="logo" aria-label="REVANOQ home" onNavigate={closeMenu}>
          <img src="/logo.png" alt="REVANOQ"/>
        </Link>
        <button type="button" className="menu-close" aria-label="Close menu" onClick={closeMenu} autoFocus>
          <span className="menu-icon" aria-hidden="true"><span/><span/><span/></span>
        </button>
      </div>
      <div className="wrap menu-content">
        <nav className="menu-links" aria-label="Mobile navigation">{navigationLinks(closeMenu)}</nav>
        <Link className="button menu-action" href="/contact" aria-current={contactCurrent} onNavigate={closeMenu}>
          Start a Project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </dialog>
  </>;
}
