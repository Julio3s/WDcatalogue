import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Logo } from './Logo'

const links = [['Expertises', '#expertises'], ['Méthode', '#methode'], ['Réalisations', '#realisations'], ['À propos', '#apropos']]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="nav-wrap">
    <Logo />
    <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Navigation principale">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Parlons de votre projet <span>↗</span></a>
    </nav>
    <button className="menu-toggle" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>
}
