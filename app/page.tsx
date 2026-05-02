export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Fintech Risk Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Get Alerts Before Your Payment Processor{' '}
          <span className="text-[#58a6ff]">Suspends Your Account</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Stripe Nuke Early Warning monitors your account health, transaction patterns, and risk signals — so you get a heads-up before the ban hammer drops.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Monitoring — $99/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No contracts.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '⚡', title: 'Real-Time Alerts', desc: 'Email & SMS notifications the moment risk signals spike.' },
            { icon: '📊', title: 'Health Dashboard', desc: 'Track dispute rates, refund ratios, and velocity metrics.' },
            { icon: '🛡️', title: 'Suspension Predictor', desc: 'ML-based scoring flags your account before Stripe does.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$99</p>
          <p className="text-[#8b949e] mb-6">/month per Stripe account</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Continuous account health monitoring',
              'Dispute & chargeback rate tracking',
              'Refund velocity alerts',
              'Email + SMS notifications',
              'Suspension risk score (daily)',
              'Webhook event analysis',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to my Stripe account?',
              a: 'You provide a restricted Stripe API key with read-only access. We never store card data or initiate transactions — only read account metrics.',
            },
            {
              q: 'How early can you detect a suspension risk?',
              a: 'Typically 3–14 days before Stripe acts. Our model watches dispute rates, refund spikes, and velocity patterns that historically precede account reviews.',
            },
            {
              q: 'What happens if I get a false positive?',
              a: 'False positives are low-cost — you get an alert and investigate. A missed suspension costs you your entire revenue stream. We err on the side of caution.',
            },
          ].map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Stripe Nuke Early Warning. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  )
}
