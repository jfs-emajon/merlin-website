import NetworkBackground from '@/components/NetworkBackground';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Network animation background */}
      <NetworkBackground />

      {/* Grid background */}
      <div className="fixed inset-0 grid-background opacity-10" />

      {/* Gradient overlays */}
      <div className="fixed inset-0 hero-gradient" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Owl Logo Placeholder - Replace with your actual image */}
        <div className="mb-12">
          {/* Uncomment and use this when you add your owl logo image:
          <img
            src="/images/owl-logo.png"
            alt="Merlin Owl Logo"
            className="w-48 h-48 mx-auto animate-float"
          />
          */}

          {/* Temporary placeholder - remove when you add your image */}
          <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-merlin-teal/20 to-merlin-cyan/20
                          border-2 border-merlin-teal/30 flex items-center justify-center animate-float">
            <span className="text-6xl">🦉</span>
          </div>
        </div>

        {/* Company Name */}
        <h1 className="text-8xl md:text-9xl font-bold tracking-wider mb-4 animate-fade-in">
          <span className="bg-gradient-to-r from-merlin-teal to-merlin-cyan bg-clip-text text-transparent glow-text">
            MERLIN
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-2xl md:text-3xl text-gray-300 font-light tracking-wide mb-8 animate-fade-in">
          Agentic AI for Distribution
        </p>

        {/* Coming Soon */}
        <p className="text-3xl md:text-4xl text-gray-300 font-light tracking-widest animate-fade-in animation-delay-300">
          COMING SOON
        </p>

        {/* Optional: Subtle status indicator */}
        <div className="mt-12 animate-fade-in animation-delay-300">
          <div className="inline-flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-merlin-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-merlin-teal"></span>
            </span>
            <span className="text-merlin-teal/70 text-sm tracking-wide">IN DEVELOPMENT</span>
          </div>
        </div>
      </div>

      {/* Minimal footer */}
      <footer className="absolute bottom-6 text-center">
        <p className="text-gray-500 text-xs tracking-wider">
          © 2025 MERLIN · CONFIDENTIAL
        </p>
      </footer>
    </main>
  );
}