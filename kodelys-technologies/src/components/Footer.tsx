import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { company } from '../config'
import { Logo } from './Logo'

export function Footer() {
  return <footer className="footer"><div className="container footer-main"><div className="footer-about"><Logo light /><p>Le numérique, à votre mesure.<br />Un partenaire engagé à vos côtés, au Bénin et au-delà.</p></div>
    <div className="footer-col"><span className="footer-label">Explorer</span><Link to="/services">Nos expertises</Link><Link to="/methode">Notre méthode</Link><Link to="/realisations">Réalisations</Link><Link to="/a-propos">À propos</Link></div>
    <div className="footer-col"><span className="footer-label">Échanger</span><Link to="/contact">Parlons de votre projet <ArrowUpRight size={14} /></Link>{company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}{company.phone && <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>}<span className="footer-place"><MapPin size={14} /> Bénin</span></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} KODELYS TECHNOLOGIES</span><span>Des idées claires. Des solutions utiles.</span><Link to="/">Retour en haut ↑</Link></div></footer>
}
