import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, Crosshair, Globe2, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { SectionHeading } from './components/SectionHeading'
import { company } from './config'
import { portfolioCategories, projects, services, steps } from './data/content'

function HeroArtwork() {
  return <div className="hero-art" aria-label="Illustration abstraite de données connectées" role="img">
    <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" />
    <div className="art-grid" />
    <div className="art-core"><span className="core-symbol">K</span><span className="core-ring" /></div>
    <div className="art-node node-a"><span className="node-icon"><Globe2 size={18} /></span><span>WEB <small>APPLICATIONS</small></span></div>
    <div className="art-node node-b"><span className="node-icon"><MapPin size={18} /></span><span>SIG <small>TERRITOIRES</small></span></div>
    <div className="art-node node-c"><span className="node-icon"><Crosshair size={18} /></span><span>DATA <small>STRUCTURÉE</small></span></div>
    <span className="art-coordinate coordinate-a">06° 22′ N<br />02° 25′ E</span>
    <span className="art-coordinate coordinate-b">COTONOU · BJ</span>
    <span className="art-caption"><i /> Des idées reliées au réel</span>
  </div>
}

function ContactForm() {
  const [status, setStatus] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const subject = String(form.get('subject') || '').trim()
    const message = String(form.get('message') || '').trim()
    const body = `Bonjour KODELYS TECHNOLOGIES,\n\n${message}\n\nNom : ${name}\nE-mail : ${email}`
    if (company.whatsapp) {
      const number = company.whatsapp.replace(/\D/g, '')
      window.open(`https://wa.me/${number}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, '_blank', 'noopener,noreferrer')
      setStatus('Votre message est prêt dans WhatsApp. Vous pourrez le relire avant de l’envoyer.')
      return
    }
    if (company.email) {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('Votre application de messagerie va s’ouvrir avec le message préparé.')
      return
    }
    setStatus('Le formulaire est prêt. Configurez VITE_WHATSAPP_NUMBER ou VITE_CONTACT_EMAIL dans le fichier .env pour activer l’envoi.')
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Votre nom<input name="name" autoComplete="name" placeholder="Comment vous appelez-vous ?" required /></label><label>Adresse e-mail<input type="email" name="email" autoComplete="email" placeholder="vous@exemple.com" required /></label></div>
    <label>Sujet<input name="subject" placeholder="Parlez-nous de votre besoin" required /></label>
    <label>Votre message<textarea name="message" rows={4} placeholder="Quelques mots sur votre projet…" required /></label>
    <div className="form-submit"><button className="button button-primary" type="submit">Préparer mon message <ArrowUpRight size={16} /></button><span>Vos informations servent uniquement à répondre à votre demande.</span></div>
    {status && <p className="form-status" role="status">{status}</p>}
  </form>
}

export default function App() {
  const [category, setCategory] = useState('Tout')
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const elements = document.querySelectorAll('.reveal')
    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) }
    }), { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  const shownProjects = projects.filter((project) => category === 'Tout' || project.category === category)

  return <>
    <Navbar />
    <main>
      <section id="accueil" className="hero">
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light"><i /> Partenaire numérique · Bénin</span>
            <h1>Le numérique,<br />à votre <em>mesure.</em></h1>
            <p className="hero-lead">Nous transformons vos idées en solutions numériques utiles, fiables et pensées pour durer.</p>
            <div className="hero-actions"><a className="button button-mint" href="#expertises">Découvrir nos expertises <ArrowRight size={16} /></a><a className="text-link text-link-light" href="#contact">Parlons de votre projet <ArrowUpRight size={16} /></a></div>
            <div className="hero-note"><span className="note-line" /> De l’idée au déploiement, un partenaire à vos côtés.</div>
          </div>
          <HeroArtwork />
        </div>
        <a className="scroll-hint" href="#apropos"><span>Défiler pour découvrir</span><ArrowDown size={15} /></a>
        <div className="hero-index">01 <span>/</span> 06</div>
      </section>

      <section id="apropos" className="intro-section section-pad">
        <div className="container intro-grid reveal">
          <div><span className="eyebrow"><i /> KODELYS TECHNOLOGIES</span><h2>La technologie a de la valeur quand elle <em>résout le bon problème.</em></h2></div>
          <div className="intro-copy"><p>Nous accompagnons les entreprises, les organisations et les particuliers dans la conception de solutions numériques adaptées à leur réalité.</p><p>Notre rôle : comprendre vos enjeux, réunir les bonnes compétences et construire des outils simples à utiliser, solides et évolutifs.</p><a className="text-link" href="#contact">Faisons connaissance <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="container values-strip reveal"><span>Notre boussole</span><div><b>Innovation</b><b>Fiabilité</b><b>Professionnalisme</b><b>Adaptabilité</b><b>Qualité</b></div></div>
      </section>

      <section id="expertises" className="services-section section-pad">
        <div className="container"><div className="section-top reveal"><SectionHeading eyebrow="Ce que nous faisons" title="La bonne expertise, au bon endroit." text="Des compétences complémentaires pour faire avancer votre projet, de la première idée à sa mise en œuvre." /><span className="section-count">01 — 06<br /><small>EXPERTISES</small></span></div>
          <div className="service-grid">{services.map(({ icon: Icon, number, title, text, tags }, index) => <article className="service-card reveal" key={number} style={{ transitionDelay: `${index * 65}ms` }}><div className="service-card-top"><span className="service-number">{number} /</span><span className="service-icon"><Icon size={20} strokeWidth={1.7} /></span></div><h3>{title}</h3><p>{text}</p><div className="service-card-bottom"><div>{tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div><a href="#contact" aria-label={`Discuter de ${title}`}><ArrowUpRight size={17} /></a></div></article>)}</div>
          <div className="services-foot reveal"><span>Un besoin qui ne figure pas ici ?</span><a className="text-link" href="#contact">Décrivons-le ensemble <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section id="methode" className="process-section section-pad">
        <div className="container"><div className="process-heading reveal"><SectionHeading eyebrow="Une méthode claire" title="De la première conversation au projet en mouvement." text="Chaque étape se construit avec vous. Vous savez où nous allons, pourquoi et ce qui vient ensuite." /><div className="process-stamp"><Compass size={26} strokeWidth={1.3} /><span>Clarté<br />à chaque étape</span></div></div>
          <div className="process-grid">{steps.map((step, i) => <article className="process-step reveal" key={step.n} style={{ transitionDelay: `${i * 85}ms` }}><div className="step-top"><span>{step.n}</span><span className="step-dash" /></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
          <div className="process-banner reveal"><span className="banner-star"><Sparkles size={19} /></span><p>Les projets solides commencent par <strong>une bonne conversation.</strong></p><a href="#contact" aria-label="Discuter de votre projet"><ArrowUpRight size={20} /></a></div>
        </div>
      </section>

      <section id="realisations" className="portfolio-section section-pad">
        <div className="container"><div className="section-top reveal"><SectionHeading eyebrow="Nos réalisations" title="Le prochain projet pourrait être le vôtre." text="Nous préparons cet espace pour présenter les projets de KODELYS. Les réalisations seront ajoutées ici dès qu’elles pourront être partagées." /><span className="portfolio-mark">K<span>.</span></span></div>
          <div className="portfolio-tabs reveal" aria-label="Filtrer les réalisations">{portfolioCategories.map((item) => <button key={item} className={category === item ? 'portfolio-tab active' : 'portfolio-tab'} onClick={() => setCategory(item)}>{item}</button>)}</div>
          {shownProjects.length ? <div className="portfolio-grid">{shownProjects.map((project) => <article className="project-card" key={project.title}><span>{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p>{project.href && <a href={project.href}>Découvrir <ArrowUpRight size={14} /></a>}</article>)}</div> : <div className="portfolio-empty reveal"><div className="empty-icon"><Crosshair size={24} /></div><div><span className="empty-kicker">ESPACE EN PRÉPARATION</span><h3>Des projets concrets, bientôt ici.</h3><p>Nous n’affichons que des réalisations vérifiées et autorisées par leurs clients.</p></div><a href="#contact" className="text-link">Créer la suite ensemble <ArrowUpRight size={15} /></a></div>}
        </div>
      </section>

      <section className="why-section section-pad">
        <div className="container why-layout"><div className="why-side reveal"><span className="eyebrow eyebrow-light"><i /> Pourquoi KODELYS</span><h2>La technique compte.<br /><em>La confiance aussi.</em></h2><p>Nous avançons avec méthode, transparence et attention portée aux détails qui font la différence dans votre quotidien.</p><a className="button button-outline" href="#contact">Découvrir notre approche <ArrowRight size={16} /></a></div>
          <div className="why-list">{[
            ['01', 'Adapté à votre réalité', 'Chaque solution part de vos besoins, de vos moyens et de votre façon de travailler.'],
            ['02', 'Pensé pour être utile', 'Nous gardons le cap sur les usages réels et les résultats attendus.'],
            ['03', 'Une expertise polyvalente', 'Web, données, logiciels, cartographie et systèmes : une vision qui relie les disciplines.'],
            ['04', 'Un accompagnement de bout en bout', 'Vous avancez avec un interlocuteur présent de la conception au déploiement.'],
          ].map(([n, title, text]) => <article className="why-item reveal" key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={17} /></article>)}</div></div>
      </section>

      <section id="contact" className="contact-section section-pad">
        <div className="container contact-layout"><div className="contact-copy reveal"><span className="eyebrow"><i /> À votre écoute</span><h2>Un projet en tête ?<br /><em>Commençons ici.</em></h2><p>Un premier échange suffit pour clarifier votre besoin et imaginer les prochaines étapes.</p>
          <div className="contact-details"><div className="contact-detail-icon"><MessageCircle size={19} /></div><div><span>ÉCRIVEZ-NOUS</span>{company.email ? <a href={`mailto:${company.email}`}>{company.email}</a> : <p>Configurez l’adresse e-mail dans <code>.env</code></p>}</div></div>
          <div className="contact-detail-location"><MapPin size={17} /><span>Basés au Bénin · Disponibles pour vos projets</span></div>
        </div><div className="contact-card reveal"><div className="contact-card-head"><div><span className="form-kicker">VOTRE PROJET, EN QUELQUES MOTS</span><h3>On vous écoute.</h3></div><span className="form-dot" /></div><ContactForm /></div></div>
      </section>
    </main>
    <Footer />
  </>
}
