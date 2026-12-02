import { SECTIONS } from '../lib/sections'

// Floating pill navigation; highlights the section you're in.
export default function Dock({ active }) {
  return (
    <nav className="dock" aria-label="Sections">
      {SECTIONS.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>
      ))}
    </nav>
  )
}
