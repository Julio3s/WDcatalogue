import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, Crosshair, Globe2, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SectionHeading } from './components/SectionHeading'
import { company } from './config'
import { portfolioCategories, projects, services, steps } from './data/content'

function HeroArtwork() {
  return <div className="hero-art" aria-label="Illustration abstraite de données connectées" role="img">
    <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-orbit orbit-three" /><div className="art-grid" />
    <div className="art-core"><span className="core-symbol">K</span><span className="core-ring" /></div>
    <div className="art-node node-a"><span className="node-icon"><Globe2 size={18} /></span><span>WEB <small>APPLICATIONS</small></span></div>
    <div className="art-node node-b"><span className="node-icon"><MapPin size={18} /></span><span>SIG <small>TERRITOIRES</small></span></div>
    <div className="art-node node-c"><span className="node-icon"><Crosshair size={18} /></span><span>DATA <small>STRUCTURÉE</small></span></div>
    <span className="art-coordinate coordinate-a">06° 22′ N<br />02° 25′ E</span><span className="art-coordinate coordinate-b">COTONOU · BJ</span><span className="art-caption"><i /> Des idées reliées au réel</span>
  </div>
}

function PageHero({ eyebrow, title, text, number }: { eyebrow: string; title: ReactNode; text: string; number: string }) {
  return <section className="page-hero"><div className="container page-hero-inner"><span className="eyebrow eyebrow-light"><i /> {eyebrow}</span><span className="page-number">{number} <i>/ 06</i></span><h1>{title}</h1><p>{text}</p><div className="page-hero-rule" /></div></section>
}

function ContactForm() {
  const [status, setStatus] = useState('')
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim(), email = String(form.get('email') || '').trim(), subject = String(form.get('subject') || '').trim(), message = String(form.get('message') || '').trim()
    const body = `Bonjour KODELYS TECHNOLOGIES,\n\n${message}\n\nNom : ${name}\nE-mail : ${email}`
    if (company.whatsapp) {
      window.open(`https://wa.me/${company.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, '_blank', 'noopener,noreferrer')
      setStatus('Votre message est prêt dans WhatsApp. Vous pourrez le relire avant de l’envoyer.'); return
    }
    if (company.email) {
      window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('Votre application de messagerie va s’ouvrir avec le message préparé.'); return
    }
    setStatus('Le formulaire est prêt. Configurez VITE_WHATSAPP_NUMBER ou VITE_CONTACT_EMAIL dans le fichier .env pour activer l’envoi.')
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Votre nom<input name="name" autoComplete="name" placeholder="Comment vous appelez-vous ?" required /></label><label>Adresse e-mail<input type="email" name="email" autoComplete="email" placeholder="vous@exemple.com" required /></label></div>
    <label>Sujet<input name="subject" placeholder="Parlez-nous de votre besoin" required /></label><label>Votre message<textarea name="message" rows={4} placeholder="Quelques mots sur votre projet…" required /></label>
    <div className="form-submit"><button className="button button-primary" type="submit">Préparer mon message <ArrowUpRight size={16} /></button><span>Vos informations servent uniquement à répondre à votre demande.</span></div>
    {status && <p className="form-status" role="status">{status}</p>}
  </form>
}

export function HomePage() {
  return <>
    <section id="accueil" className="hero"><div className="container hero-layout"><div className="hero-copy"><span className="eyebrow eyebrow-light"><i /> Partenaire numérique · Bénin</span><h1>Le numérique,<br />à votre <em>mesure.</em></h1><p className="hero-lead">Nous transformons vos idées en solutions numériques utiles, fiables et pensées pour durer.</p><div className="hero-actions"><Link className="button button-mint" to="/services">Découvrir nos services <ArrowRight size={16} /></Link><Link className="text-link text-link-light" to="/contact">Parlons de votre projet <ArrowUpRight size={16} /></Link></div><div className="hero-note"><span className="note-line" /> De l’idée au déploiement, un partenaire à vos côtés.</div></div><HeroArtwork /></div><Link className="scroll-hint" to="/a-propos"><span>Rencontrer KODELYS</span><ArrowDown size={15} /></Link><div className="hero-index">01 <span>/</span> 06</div></section>
    <section className="home-intro section-pad"><div className="container home-intro-grid reveal"><div><span className="eyebrow"><i /> KODELYS TECHNOLOGIES</span><h2>La technologie a de la valeur quand elle <em>résout le bon problème.</em></h2></div><div><p>Nous accompagnons entreprises, organisations et particuliers dans la conception de solutions numériques adaptées à leur réalité.</p><Link className="text-link" to="/a-propos">En savoir plus sur KODELYS <ArrowUpRight size={16} /></Link></div></div></section>
    <section className="home-services section-pad"><div className="container"><div className="section-top reveal"><SectionHeading eyebrow="Nos expertises" title="Les compétences pour faire avancer vos idées." text="Un éventail de services numériques, réunis autour de vos besoins." /><span className="section-count">01 — 06<br /><small>EXPERTISES</small></span></div><div className="service-grid">{services.slice(0, 3).map(({ icon: Icon, number, title, text }) => <article className="service-card reveal" key={number}><div className="service-card-top"><span className="service-number">{number} /</span><span className="service-icon"><Icon size={20} strokeWidth={1.7} /></span></div><h3>{title}</h3><p>{text}</p><div className="service-card-bottom"><span /><Link to="/services" aria-label={`Découvrir ${title}`}><ArrowUpRight size={17} /></Link></div></article>)}</div><div className="home-services-link reveal"><Link className="text-link" to="/services">Voir nos six expertises <ArrowRight size={16} /></Link></div></div></section>
    <section className="home-cta section-pad"><div className="container home-cta-inner reveal"><span className="eyebrow eyebrow-light"><i /> Une méthode claire</span><div><h2>Le bon projet commence par <em>une conversation.</em></h2><Link className="button button-mint" to="/methode">Découvrir notre méthode <ArrowRight size={16} /></Link></div></div></section>
  </>
}

export function AboutPage() {
  const values = [['01','Innovation'],['02','Fiabilité'],['03','Professionnalisme'],['04','Adaptabilité'],['05','Qualité']]
  const strengths = [['01','Adapté à votre réalité','Chaque solution part de vos besoins, de vos moyens et de votre façon de travailler.'],['02','Pensé pour être utile','Nous gardons le cap sur les usages réels et les résultats attendus.'],['03','Une expertise polyvalente','Web, données, logiciels, cartographie et systèmes : une vision qui relie les disciplines.'],['04','Un partenaire impliqué','Nous restons à vos côtés de la conception jusqu’au déploiement.']]
  return <><PageHero eyebrow="Qui nous sommes" title={<>Une équipe numérique<br /><em>à vos côtés.</em></>} text="KODELYS TECHNOLOGIES imagine et met en œuvre des solutions numériques adaptées aux réalités de ses clients." number="02" /><section className="about-story section-pad"><div className="container about-story-grid reveal"><div><span className="eyebrow"><i /> Notre mission</span><h2>Comprendre avant de <em>construire.</em></h2></div><div><p>Nous accompagnons les entreprises, les organisations et les particuliers dans leurs projets informatiques, du premier échange au déploiement.</p><p>Notre ambition est de rendre la technologie plus utile et accessible : des outils clairs, robustes et évolutifs, conçus en lien étroit avec les personnes qui les utilisent.</p><Link className="text-link" to="/services">Explorer nos expertises <ArrowRight size={16} /></Link></div></div></section><section className="values-section section-pad"><div className="container"><SectionHeading eyebrow="Nos repères" title="Des principes concrets, au quotidien." text="Ils guident nos décisions et la manière dont nous travaillons avec vous." /><div className="values-grid">{values.map(([n,title])=><article className="value-card reveal" key={n}><span>{n}</span><h3>{title}</h3><div className="value-line" /></article>)}</div></div></section><section className="why-section section-pad"><div className="container why-layout"><div className="why-side reveal"><span className="eyebrow eyebrow-light"><i /> Pourquoi KODELYS</span><h2>La technique compte.<br /><em>La confiance aussi.</em></h2><p>Nous avançons avec méthode, transparence et attention portée aux détails qui font la différence.</p><Link className="button button-outline" to="/contact">Échangeons sur votre projet <ArrowRight size={16} /></Link></div><div className="why-list">{strengths.map(([n,title,text])=><article className="why-item reveal" key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div><Check size={17} /></article>)}</div></div></section></>
}

export function ServicesPage() {
  return <><PageHero eyebrow="Nos services" title={<>Des solutions pensées<br /><em>pour vos ambitions.</em></>} text="Des outils numériques qui répondent aux besoins réels de votre organisation et évoluent avec elle." number="03" /><section className="services-section section-pad"><div className="container"><div className="section-top reveal"><SectionHeading eyebrow="Six domaines d’expertise" title="Une expertise polyvalente, un objectif commun." text="Associons les bonnes compétences pour donner forme à votre projet." /><span className="section-count">01 — 06<br /><small>EXPERTISES</small></span></div><div className="service-grid">{services.map(({icon:Icon,number,title,text,tags},i)=><article className="service-card reveal" key={number} style={{transitionDelay:`${i*50}ms`}}><div className="service-card-top"><span className="service-number">{number} /</span><span className="service-icon"><Icon size={20} strokeWidth={1.7}/></span></div><h3>{title}</h3><p>{text}</p><div className="service-card-bottom"><div>{tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div><Link to="/contact" aria-label={`Discuter de ${title}`}><ArrowUpRight size={17}/></Link></div></article>)}</div><div className="services-foot reveal"><span>Un besoin particulier ?</span><Link className="text-link" to="/contact">Décrivons-le ensemble <ArrowRight size={16}/></Link></div></div></section><section className="simple-cta"><div className="container simple-cta-row"><p>Votre idée mérite une solution à sa mesure.</p><Link className="button button-primary" to="/contact">Parlons-en <ArrowUpRight size={16}/></Link></div></section></>
}

export function MethodPage() {
  return <><PageHero eyebrow="Notre méthode" title={<>De l’idée au projet<br /><em>en mouvement.</em></>} text="Une démarche claire et collaborative, pensée pour faire avancer votre projet étape par étape." number="04" /><section className="process-section section-pad"><div className="container"><div className="process-heading reveal"><SectionHeading eyebrow="En quatre étapes" title="Vous savez où nous allons, et pourquoi." text="Chaque étape se construit avec vous. Nous validons le cap ensemble avant d’avancer." /><div className="process-stamp"><Compass size={26} strokeWidth={1.3}/><span>Clarté<br/>à chaque étape</span></div></div><div className="process-grid">{steps.map((step,i)=><article className="process-step reveal" key={step.n} style={{transitionDelay:`${i*85}ms`}}><div className="step-top"><span>{step.n}</span><span className="step-dash"/></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><div className="process-banner reveal"><span className="banner-star"><Sparkles size={19}/></span><p>Un échange pour commencer, <strong>une méthode pour avancer.</strong></p><Link to="/contact" aria-label="Discuter de votre projet"><ArrowUpRight size={20}/></Link></div></div></section><section className="method-note section-pad"><div className="container method-note-grid reveal"><span className="eyebrow"><i/> Tout au long du projet</span><p>Vous restez au cœur des décisions : démonstrations régulières, retours intégrés et étapes de validation visibles.</p><Link className="text-link" to="/contact">Préparer un premier échange <ArrowRight size={16}/></Link></div></section></>
}

export function PortfolioPage() {
  const [category,setCategory]=useState('Tout')
  const shownProjects=projects.filter(project=>category==='Tout'||project.category===category)
  return <><PageHero eyebrow="Nos réalisations" title={<>Des projets utiles.<br /><em>Du travail bien fait.</em></>} text="Nous présenterons ici les projets de KODELYS que leurs clients nous autorisent à partager." number="05" /><section className="portfolio-section section-pad"><div className="container"><div className="portfolio-heading reveal"><SectionHeading eyebrow="Le portfolio" title="Des solutions concrètes, bientôt ici." text="Nous n’inventons pas de références : cet espace accueillera des réalisations vérifiées au fil des projets." /><span className="portfolio-mark">K<span>.</span></span></div><div className="portfolio-tabs reveal" aria-label="Filtrer les réalisations">{portfolioCategories.map(item=><button key={item} className={category===item?'portfolio-tab active':'portfolio-tab'} onClick={()=>setCategory(item)}>{item}</button>)}</div>{shownProjects.length?<div className="portfolio-grid">{shownProjects.map(project=><article className="project-card" key={project.title}><span>{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p>{project.href&&<a href={project.href}>Découvrir <ArrowUpRight size={14}/></a>}</article>)}</div>:<div className="portfolio-empty reveal"><div className="empty-icon"><Crosshair size={24}/></div><div><span className="empty-kicker">ESPACE EN PRÉPARATION</span><h3>Les projets KODELYS seront bientôt présentés ici.</h3><p>Nous affichons uniquement des réalisations vérifiées et autorisées par leurs clients.</p></div><Link to="/contact" className="text-link">Créer la suite ensemble <ArrowUpRight size={15}/></Link></div>}</div></section></>
}

export function ContactPage() {
  return <><PageHero eyebrow="Contact" title={<>Parlons de votre<br /><em>projet.</em></>} text="Un premier échange suffit pour clarifier votre besoin et imaginer les prochaines étapes." number="06" /><section className="contact-section section-pad"><div className="container contact-layout"><div className="contact-copy reveal"><span className="eyebrow"><i /> À votre écoute</span><h2>On commence<br /><em>par une conversation.</em></h2><p>Décrivez-nous votre idée, votre défi ou le résultat que vous aimeriez atteindre.</p><div className="contact-details"><div className="contact-detail-icon"><MessageCircle size={19}/></div><div><span>ÉCRIVEZ-NOUS</span>{company.email?<a href={`mailto:${company.email}`}>{company.email}</a>:<p>L’adresse professionnelle sera configurée prochainement.</p>}</div></div><div className="contact-detail-location"><MapPin size={17}/><span>Basés au Bénin · Disponibles pour vos projets</span></div></div><div className="contact-card reveal"><div className="contact-card-head"><div><span className="form-kicker">VOTRE PROJET, EN QUELQUES MOTS</span><h3>On vous écoute.</h3></div><span className="form-dot"/></div><ContactForm/></div></div></section></>
}
