import React from 'react'
import SocialProof from './SocialProof'
import PhoneMockup from './PhoneMockup'

export default function Hero() {
  return (
    <section className="text-center px-6 pt-16 flex flex-col items-center">
      <SocialProof />

      <h1 className="font-fraunces text-[clamp(40px,5.5vw,72px)] font-extrabold leading-[1.08] tracking-tight text-[#1a1a1a] mb-6"
        style={{ animation: 'fadeUp 0.7s ease both' }}>
        The Safest Way to<br />Shop for Groceries
      </h1>

      <p className="text-[clamp(14px,1.8vw,17px)] text-gray-500 max-w-[430px] mb-9 leading-relaxed"
        style={{ animation: 'fadeUp 0.7s ease 0.12s both' }}>
        Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients
        from Your Family's Diet and Get Expert-Backed Food Insights
      </p>

      <div className="flex items-center justify-center gap-6 mb-16"
        style={{ animation: 'fadeUp 0.7s ease 0.22s both' }}>
        <button className="bg-[#3d5a1e] text-white border-none rounded-full px-7 py-3.5 text-[15px] font-medium flex items-center gap-2.5 cursor-pointer hover:bg-[#5a7a2e] hover:-translate-y-px transition-all font-dm">
          <span className="text-base">🍎</span> Download for iOS
        </button>
        <a href="#" className="text-[15px] text-[#1a1a1a] font-medium hover:underline hover:opacity-70 transition-opacity">
          Join the Olive Community <span>→</span>
        </a>
      </div>

      <div style={{ animation: 'fadeUp 0.9s ease 0.3s both' }}>
        <PhoneMockup />
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
