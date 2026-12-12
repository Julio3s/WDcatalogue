import { AppWindow, Blocks, Database, MapPinned, MonitorCog, Workflow } from 'lucide-react'

export const services = [
  { icon: AppWindow, number: '01', title: 'Web & applications', text: 'Des expériences web rapides, intuitives et conçues autour des usages de vos équipes et de vos clients.', tags: ['Sites web', 'Applications'] },
  { icon: Blocks, number: '02', title: 'Logiciels métiers', text: 'Des outils de gestion adaptés à votre activité pour simplifier les opérations et éclairer vos décisions.', tags: ['Gestion', 'Automatisation'] },
  { icon: MapPinned, number: '03', title: 'Cartographie & SIG', text: 'La donnée géographique devient un outil concret pour comprendre vos territoires et guider vos actions.', tags: ['Cartographie', 'Géospatial'] },
  { icon: Workflow, number: '04', title: 'API & intégration', text: 'Nous faisons dialoguer vos outils et vos données grâce à des intégrations fiables et bien documentées.', tags: ['API', 'Interopérabilité'] },
  { icon: Database, number: '05', title: 'Données & bases', text: 'Des fondations solides pour organiser, protéger et exploiter l’information utile à votre organisation.', tags: ['Architecture', 'Information'] },
  { icon: MonitorCog, number: '06', title: 'Assistance informatique', text: 'Installation, maintenance et accompagnement technique pour garder vos outils opérationnels.', tags: ['Support', 'Déploiement'] },
]

export const steps = [
  { n: '01', title: 'Écouter', text: 'Comprendre votre contexte, vos contraintes et le résultat que vous souhaitez atteindre.' },
  { n: '02', title: 'Cadrer', text: 'Définir ensemble une solution réaliste, un périmètre clair et les prochaines étapes.' },
  { n: '03', title: 'Construire', text: 'Concevoir et développer avec des points de validation réguliers.' },
  { n: '04', title: 'Accompagner', text: 'Tester, déployer et rester disponibles pour la suite de votre projet.' },
]

export const portfolioCategories = ['Tout', 'Applications web', 'Logiciels de gestion', 'Solutions cartographiques', 'Systèmes informatiques']
// Add confirmed client work here when it is ready to share.
export const projects: Array<{ title: string; category: string; summary: string; href?: string }> = []
