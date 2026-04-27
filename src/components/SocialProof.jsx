import React from 'react'

// Real face photos from UI Faces / randomuser.me (free for use)
const avatars = [
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/men/45.jpg',
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/women/68.jpg',
]

export default function SocialProof() {
  return (
    <div className="inline-flex items-center gap-3 bg-white rounded-full py-2 pl-2 pr-5 text-sm text-gray-500 mb-8 shadow-sm">
      {/* Overlapping avatar stack */}
      <div className="flex">
        {avatars.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`user ${i + 1}`}
            className="w-8 h-8 rounded-full border-2 border-[#f5f2e8] object-cover flex-shrink-0"
            style={{ marginLeft: i === 0 ? 0 : '-10px', zIndex: avatars.length - i }}
          />
        ))}
        {/* 3k+ badge */}
        <div
          className="w-8 h-8 rounded-full border-2 border-[#f5f2e8] bg-gray-100 flex items-center justify-center text-[10px] font-semibold text-gray-500 flex-shrink-0"
          style={{ marginLeft: '-10px', zIndex: 0 }}
        >
          3k+
        </div>
      </div>
      <span>Trusted by thousands of healthy families</span>
    </div>
  )
}
