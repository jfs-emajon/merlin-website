import OwlLogo from '@/components/OwlLogo';
import NetworkBackground from '@/components/NetworkBackground';
import EmailCapture from '@/components/EmailCapture';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Network animation background */}
      <NetworkBackground />

      {/* Grid background */}
      <div className="fixed inset-0 grid-background opacity-20" />

      {/* Gradient overlays */}
      <div className="fixed inset-0 hero-gradient" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="text-center mb-16 animate-fade-in">
          {/* Owl Logo */}
          <div className="flex justify-center mb-8 animate-float">
            <OwlLogo className="w-40 h-48" />
          </div>

          {/* Company Name */}
          <h1 className="text-7xl md:text-8xl font-bold tracking-wider mb-4">
            <span className="bg-gradient-to-r from-merlin-teal to-merlin-cyan bg-clip-text text-transparent glow-text">
              MERLIN
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wide">
            AI-Powered Business Intelligence
          </p>
        </header>

        {/* Main Content */}
        <div className="text-center space-y-12 animate-fade-in animation-delay-300">
          {/* Mission Statement */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-merlin-teal">
              Transforming Data Into Strategic Insights
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              Merlin leverages cutting-edge artificial intelligence to deliver unprecedented
              business intelligence capabilities. Our platform transforms complex data into
              actionable insights, empowering organizations to make informed decisions with confidence.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16">
            <div className="group p-6 rounded-lg bg-merlin-dark/30 backdrop-blur-sm border border-merlin-teal/20
                          hover:border-merlin-teal/40 transition-all duration-300">
              <div className="text-merlin-teal text-4xl mb-4">◉</div>
              <h3 className="text-xl font-semibold mb-2 text-white">Predictive Analytics</h3>
              <p className="text-gray-400 text-sm">
                Advanced machine learning models that anticipate market trends and business outcomes
              </p>
            </div>

            <div className="group p-6 rounded-lg bg-merlin-dark/30 backdrop-blur-sm border border-merlin-teal/20
                          hover:border-merlin-teal/40 transition-all duration-300">
              <div className="text-merlin-teal text-4xl mb-4">◈</div>
              <h3 className="text-xl font-semibold mb-2 text-white">Real-time Intelligence</h3>
              <p className="text-gray-400 text-sm">
                Instant insights from streaming data sources with millisecond latency
              </p>
            </div>

            <div className="group p-6 rounded-lg bg-merlin-dark/30 backdrop-blur-sm border border-merlin-teal/20
                          hover:border-merlin-teal/40 transition-all duration-300">
              <div className="text-merlin-teal text-4xl mb-4">◆</div>
              <h3 className="text-xl font-semibold mb-2 text-white">Natural Language</h3>
              <p className="text-gray-400 text-sm">
                Query your data using plain English and receive comprehensive analysis
              </p>
            </div>
          </div>

          {/* Status Section */}
          <div className="py-12">
            <div className="inline-flex items-center space-x-2 px-6 py-3 rounded-full
                          bg-merlin-dark/50 border border-merlin-amber/30 backdrop-blur-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-merlin-amber opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-merlin-amber"></span>
              </span>
              <span className="text-merlin-amber font-medium">Currently in Stealth Mode</span>
            </div>
          </div>

          {/* Email Capture */}
          <div className="max-w-2xl mx-auto space-y-6">
            <h3 className="text-2xl font-semibold text-white">
              Be the First to Experience the Future
            </h3>
            <p className="text-gray-400">
              Join our exclusive waitlist for early access to Merlin&apos;s revolutionary platform
            </p>
            <EmailCapture />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-merlin-teal/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <OwlLogo className="w-8 h-10" />
              <span className="text-merlin-teal font-semibold text-lg">MERLIN</span>
            </div>

            <div className="text-center md:text-right text-gray-400 text-sm">
              <p>CONFIDENTIAL AND PROPRIETARY</p>
              <p className="mt-1">© 2025 Merlin. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animation-delay-300 {
          animation-delay: 300ms;
        }
      `}</style>
    </main>
  );
}