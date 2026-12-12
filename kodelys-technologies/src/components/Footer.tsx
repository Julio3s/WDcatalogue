import { ArrowUpRight, MapPin } from 'lucide-react'
import { company } from '../config'
import { Logo } from './Logo'

export function Footer() {
  return <footer className="footer"><div className="container footer-main"><div className="footer-about"><Logo light /><p>Le numérique, à votre mesure.<br />Un partenaire engagé à vos côtés, au Bénin et au-delà.</p></div>
    <div className="footer-col"><span className="footer-label">Explorer</span><a href="#expertises">Nos expertises</a><a href="#methode">Notre méthode</a><a href="#realisations">Réalisations</a><a href="#apropos">À propos</a></div>
    <div className="footer-col"><span className="footer-label">Échanger</span><a href="#contact">Parlons de votre projet <ArrowUpRight size={14} /></a>{company.email && <a href={`mailto:${company.email}`}>{company.email}</a>}{company.phone && <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>}<span className="footer-place"><MapPin size={14} /> Bénin</span></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} KODELYS TECHNOLOGIES</span><span>Des idées claires. Des solutions utiles.</span><a href="#accueil">Retour en haut ↑</a></div></footer>
}
