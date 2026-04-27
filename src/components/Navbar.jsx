import React from 'react'
import OliveLogo from './OliveLogo'

const navLinks = [
  { label: 'Solutions', hasArrow: true },
  { label: 'Features' },
  { label: 'Pricing' },
  { label: 'Blog', hasArrow: true },
  { label: 'Restaurants' },
  { label: 'Food', hasArrow: true },
]

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-12 py-[18px] bg-[#f5f2e8] sticky top-0 z-50 border-b border-black/5">
      <a href="#" className="flex items-center gap-1 font-fraunces font-bold text-[22px] text-olive no-underline">
        <OliveLogo />
        <span>live</span>
      </a>

      <div className="flex items-center gap-7">
        {navLinks.map(({ label, hasArrow }) => (
          <a key={label} href="#" className="text-sm text-[#1a1a1a] opacity-80 hover:opacity-100 transition-opacity">
            {label}{hasArrow && <span className="text-[11px]"> ↓</span>}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-5">
        <a href="#" className="text-sm text-[#1a1a1a] opacity-70 hover:opacity-100 transition-opacity">Sign in</a>
        <a href="#" className="bg-olive text-white text-sm font-medium px-[22px] py-[10px] rounded-full flex items-center gap-2 hover:bg-olive-light hover:-translate-y-px transition-all">
          Get Olive <span>→</span>
        </a>
      </div>
    </nav>
  )
}
