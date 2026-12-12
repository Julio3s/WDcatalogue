import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Logo } from './Logo'

const links = [['Expertises', '/services'], ['Méthode', '/methode'], ['Réalisations', '/realisations'], ['À propos', '/a-propos']]

export function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="site-header"><div className="nav-wrap">
    <Logo />
    <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Navigation principale">
      {links.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setOpen(false)}>{label}</NavLink>)}
      <Link className="nav-contact" to="/contact" onClick={() => setOpen(false)}>Parlons de votre projet <span>↗</span></Link>
    </nav>
    <button className="menu-toggle" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>
}
