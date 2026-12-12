import { ArrowUpRight } from 'lucide-react'
import { company } from '../config'

export function Logo({ light = false }: { light?: boolean }) {
  return <a className={`brand${light ? ' brand-light' : ''}`} href="#accueil" aria-label="Kodelys Technologies, accueil">
    <span className="brand-mark" aria-hidden="true"><i /><i /><b /></span>
    <span className="brand-word"><strong>{company.name}</strong><small>{company.descriptor}</small></span>
    <ArrowUpRight className="brand-arrow" size={13} aria-hidden="true" />
  </a>
}
