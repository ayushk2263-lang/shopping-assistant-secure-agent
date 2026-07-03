import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden">
      {/* Background Gradients and Ambient Glows */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-indigo-500/10 blur-[80px] sm:blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-purple-500/10 blur-[80px] sm:blur-[120px]"></div>
        {/* Subtle grid pattern background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #818cf8 1px, transparent 1px)`,
            backgroundSize: "24px 24px"
          }}
        ></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center">
        {/* Tagline / Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 mb-8 animate-fade-in shadow-inner">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Next-Generation Secure Shopping Agent
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl leading-tight sm:leading-none mb-6">
          Shop Smarter and Safer with{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent drop-shadow-sm">
            AI Guardrails
          </span>
        </h1>

        {/* Subhead */}
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10">
          SecureCart AI is a retail assistant powered by Google ADK and Gemini.
          Experience secure checkout, single-use coupon validation, and robust threat defenses.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <Link
            href="/chat"
            className="group relative px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/40 hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            Launch Chat Assistant
            <svg
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
          <a
            href="https://github.com/google/agents-adk"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl font-semibold bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all duration-200 text-slate-300 hover:text-white flex items-center justify-center"
          >
            Learn about Google ADK
          </a>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl text-left">
          {/* Card 1 */}
          <div className="relative group rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-sm hover:border-indigo-500/30 hover:bg-slate-900/60 transition-all duration-300 shadow-lg">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-5 text-indigo-400 group-hover:bg-indigo-500/20 transition-all">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Secure Coupon Redemption</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Strict logic prevents double redemption of single-use discount codes, validating registered user IDs dynamically.
            </p>
          </div>

          {/* Card 2 */}
          <div className="relative group rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-sm hover:border-purple-500/30 hover:bg-slate-900/60 transition-all duration-300 shadow-lg">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-5 text-purple-400 group-hover:bg-purple-500/20 transition-all">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Verified Checkout Flow</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Integrates server-side cart ownership checks to block unauthorized order access and parameter tampering.
            </p>
          </div>

          {/* Card 3 */}
          <div className="relative group rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-sm hover:border-pink-500/30 hover:bg-slate-900/60 transition-all duration-300 shadow-lg">
            <div className="w-12 h-12 rounded-lg bg-pink-500/10 flex items-center justify-center mb-5 text-pink-400 group-hover:bg-pink-500/20 transition-all">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">STRIDE Threat Modeled</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Built on a foundation of automated threat scans, Semgrep validation rules, and outcome-based TDD gates.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
