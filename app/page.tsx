import Image from 'next/image';
import NetworkBackground from '@/components/NetworkBackground';

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0A1628]">
      {/* Subtle Network animation background */}
      <div className="opacity-30">
        <NetworkBackground />
      </div>

      {/* Very subtle gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-[#0A1628]/50 to-[#0A1628]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Owl Logo with MERLIN text */}
        <div className="mb-8">
          {/*
            IMPORTANT: Save your owl image as merlin-owl.jpg in the public folder
            The image from your presentation should be saved at:
            /Users/jfs/projects/Merlin/website/public/merlin-owl.jpg
          */}
          <div className="relative w-96 h-96 mx-auto animate-float">
            {/* Temporary placeholder - Replace with your actual image */}
            <div className="w-full h-full bg-gradient-to-b from-[#1a2b3d] to-[#0A1628] rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🦉</div>
                <p className="text-merlin-amber text-sm">Add merlin-owl.jpg to /public</p>
              </div>
            </div>

            {/* Uncomment this when you add your image: */}
            {/*
            <Image
              src="/merlin-owl.jpg"
              alt="Merlin - Agentic AI for Distribution"
              width={384}
              height={384}
              className="object-contain"
              priority
            />
            */}
          </div>
        </div>

        {/* Tagline */}
        <p className="text-xl md:text-2xl text-gray-400 font-light tracking-wide mb-8 animate-fade-in">
          Agentic AI for Distribution
        </p>

        {/* Coming Soon */}
        <p className="text-3xl md:text-4xl font-light tracking-[0.3em] animate-fade-in animation-delay-300">
          <span className="bg-gradient-to-r from-[#4DD0E1] to-[#00BCD4] bg-clip-text text-transparent">
            COMING SOON
          </span>
        </p>

        {/* Optional: Subtle status indicator */}
        <div className="mt-12 animate-fade-in animation-delay-300">
          <div className="inline-flex items-center space-x-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4DD0E1] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4DD0E1]"></span>
            </span>
            <span className="text-[#4DD0E1]/50 text-xs tracking-widest uppercase">In Development</span>
          </div>
        </div>
      </div>

      {/* Minimal footer */}
      <footer className="absolute bottom-6 text-center">
        <p className="text-gray-600 text-xs tracking-widest uppercase">
          © 2025 Merlin · Confidential
        </p>
      </footer>
    </main>
  );
}