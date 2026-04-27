import React from 'react'

const breakdown = [
  { label: 'Sugars', pct: 35, color: '#ef4444' },
  { label: 'Additives', pct: 55, color: '#f97316' },
  { label: 'Nutrients', pct: 75, color: '#22c55e' },
]

function PhoneCard() {
  return (
    <div className="relative z-10 w-[260px] bg-white rounded-[44px] p-[10px] shadow-[0_30px_80px_rgba(0,0,0,0.15),0_4px_20px_rgba(0,0,0,0.08)] flex-shrink-0">
      {/* Notch */}
      <div className="w-[90px] h-[26px] bg-[#111] rounded-b-2xl mx-auto mb-[10px]" />

      {/* Inner screen */}
      <div className="bg-[#f9f7f3] rounded-[36px] overflow-hidden pb-4">
        {/* Product card */}
        <div className="p-4">
          {/* Product row */}
          <div className="flex items-start gap-3 mb-3">
            <div className="w-[54px] h-[54px] rounded-xl bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-2xl flex-shrink-0">
              🫒
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[13px] font-semibold text-[#1a1a1a] leading-tight mb-0.5">
                Fig and Olive Crackers, Fig and Olive
              </h4>
              <p className="text-[11px] text-gray-400">Lesley Stowe</p>
            </div>
            <div className="flex gap-2 text-gray-300 text-base flex-shrink-0">
              <span>♡</span>
              <span>⊕</span>
            </div>
          </div>

          {/* Score badge */}
          <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 rounded-full px-3 py-1 mb-3">
            <span className="font-fraunces text-[18px] font-bold text-amber-900">46/100</span>
            <span className="text-[10px] text-amber-800 font-medium">Score</span>
          </div>

          {/* Oliver Says */}
          <div className="bg-white rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-200 to-green-400 flex items-center justify-center text-sm flex-shrink-0">
                🫒
              </div>
              <span className="text-[12px] font-semibold text-[#1a1a1a]">Oliver Says:</span>
            </div>
            <p className="text-[10.5px] text-gray-500 leading-[1.55]">
              "This product's low score mainly comes from the processed sugars, like honey and brown sugar,
              which can impact your family's health when consumed frequently, especially for kids who are still
              developing. Additionally, there are several additives that aren't ideal for your goal of avoiding
              processed foods, making this a choice to consider more carefully."
            </p>
          </div>
        </div>

        {/* Breakdown */}
        <div className="px-4">
          <div className="text-[11px] font-semibold text-[#1a1a1a] mb-2">Breakdown</div>
          {breakdown.map(({ label, pct, color }) => (
            <div key={label} className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] text-gray-400 w-14 flex-shrink-0">{label}</span>
              <div className="flex-1 bg-gray-200 rounded h-1.5 overflow-hidden">
                <div className="h-full rounded" style={{ width: `${pct}%`, background: color }} />
              </div>
              <span className="text-[10px] text-gray-400 w-7 text-right flex-shrink-0">{pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function PhoneMockup() {
  return (
    <div className="relative inline-flex items-end justify-center">
      {/* Left ghost */}
      <div
        className="w-[190px] bg-white rounded-[38px] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.1)] opacity-30 flex-shrink-0 self-end"
        style={{ marginRight: '-30px', transform: 'scale(0.9) rotate(-3deg)', transformOrigin: 'bottom right' }}
      >
        <div className="bg-[#f0ede5] rounded-[32px] h-[280px]" />
      </div>

      <PhoneCard />

      {/* Right ghost */}
      <div
        className="w-[190px] bg-white rounded-[38px] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.1)] opacity-30 flex-shrink-0 self-end"
        style={{ marginLeft: '-30px', transform: 'scale(0.9) rotate(3deg)', transformOrigin: 'bottom left' }}
      >
        <div className="bg-[#f0ede5] rounded-[32px] h-[280px]" />
      </div>

      {/* Glow */}
      <div
        className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-4/5 h-3/5 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(90,122,46,0.14) 0%, transparent 70%)', filter: 'blur(24px)', zIndex: 0 }}
      />
    </div>
  )
}
