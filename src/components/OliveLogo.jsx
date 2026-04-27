import React from 'react'

export default function OliveLogo({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="16" cy="21" rx="9" ry="10" fill="#3d5a1e" />
      <ellipse cx="16" cy="21" rx="5" ry="6.5" fill="#5a7a2e" />
      <path
        d="M16 12 C16 12 19 6 25 7"
        stroke="#3d5a1e"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="25.5" cy="6.5" r="2.8" fill="#5a7a2e" />
    </svg>
  )
}
