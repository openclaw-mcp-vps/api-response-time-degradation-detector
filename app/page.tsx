export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Catch API slowdowns<br />
          <span className="text-[#58a6ff]">before customers complain</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Traditional uptime monitors only catch outages. Our statistical trend engine detects gradual response time degradation — the silent killer of API reliability — hours before it becomes a crisis.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Monitoring — $14/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Cancel anytime.</p>

        {/* Feature highlights */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Trend Detection', desc: 'Linear regression and moving averages surface degradation patterns invisible to threshold alerts.' },
            { title: 'Anomaly Scoring', desc: 'Z-score and IQR-based algorithms flag statistical outliers in your response time distributions.' },
            { title: 'Early Alerts', desc: 'Get notified via Slack, email, or webhook hours before p99 latency breaches SLA limits.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$14</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              'Up to 50 monitored endpoints',
              'Check interval as low as 30 seconds',
              'Statistical degradation detection',
              'Slack, email & webhook alerts',
              'p50 / p95 / p99 latency dashboards',
              '90-day metric retention',
              'API access',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How is this different from Pingdom or UptimeRobot?',
              a: 'Those tools alert when your API goes down. We alert when your API is getting slower — before it goes down. We track response time trends over time and use statistical models to detect degradation patterns that simple threshold checks miss entirely.',
            },
            {
              q: 'What kind of APIs can I monitor?',
              a: 'Any HTTP/HTTPS endpoint — REST, GraphQL, webhooks, third-party APIs you depend on. You provide the URL, optional headers, and request body. We handle the rest.',
            },
            {
              q: 'How quickly will I be alerted to a problem?',
              a: 'With 30-second check intervals, trend anomalies are typically surfaced within 5–15 minutes of degradation onset. You can tune sensitivity thresholds to balance noise vs. early warning.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} API Response Time Degradation Detector. All rights reserved.
      </footer>
    </main>
  )
}
