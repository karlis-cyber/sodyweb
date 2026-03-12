import React from 'react';
import { Link } from 'react-router';
import svgPaths from '../../imports/svg-uyofz9rk2p';

interface LegalLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function LegalLayout({ children, title }: LegalLayoutProps) {
  return (
    <div className="bg-white min-h-[100svh] flex flex-col font-sans">
      <nav className="w-full h-20 px-6 md:px-10 flex items-center justify-between border-b border-black/5 sticky top-0 bg-white z-50">
        <Link to="/" className="hover:opacity-70 transition-opacity">
          <svg className="h-8 w-auto block" fill="none" viewBox="0 0 1322.75 351" preserveAspectRatio="xMidYMid meet">
            <g fill="black">
              <path d={svgPaths.p2b1c5a00} />
              <path d={svgPaths.p30671800} />
              <path d={svgPaths.p7febf80} />
              <path d={svgPaths.p2468b000} />
            </g>
          </svg>
        </Link>
        <Link to="/" className="text-sm uppercase tracking-widest hover:opacity-50 transition-opacity font-medium" style={{ fontFamily: '"Neutral_Sans:Medium", system-ui' }}>
          Back to Home
        </Link>
      </nav>

      <main className="flex-grow w-full max-w-4xl mx-auto px-6 py-20 md:py-32">
        <h1 className="text-5xl md:text-7xl uppercase mb-12 tracking-tight leading-none font-bold" style={{ fontFamily: '"Decalotype:Bold", system-ui' }}>
          {title}
        </h1>
        <div className="prose prose-neutral max-w-none prose-headings:font-bold prose-headings:uppercase prose-headings:tracking-tight prose-p:leading-relaxed prose-p:text-black/70" style={{ fontFamily: '"Neutral_Sans:Regular", system-ui' }}>
          {children}
        </div>
      </main>

      <footer className="bg-white pt-16 pb-8 px-6 md:px-10 border-t border-black/5 mt-auto">
        <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-black/40 text-[13px] font-medium" style={{ fontFamily: '"Neutral_Sans:Medium", system-ui' }}>
            © 2026 Sody. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link to="/privacy" className="text-black/40 hover:text-black transition-colors text-[13px] font-medium" style={{ fontFamily: '"Neutral_Sans:Medium", system-ui' }}>
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-black/40 hover:text-black transition-colors text-[13px] font-medium" style={{ fontFamily: '"Neutral_Sans:Medium", system-ui' }}>
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
