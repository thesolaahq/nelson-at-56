import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  onExploreClick: () => void;
}

export function Navbar({ onExploreClick }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, (window.scrollY / docHeight) * 100));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#odyssey', label: 'Odyssey' },
    { href: '#sculptures', label: 'Sculptures' },
    { href: '#ibieka', label: "Ibie'ka" },
    { href: '#solaa-ntm', label: 'Solaa & NTM' },
    { href: '#tributes', label: 'Dedication' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B0A08]/92 backdrop-blur-md border-b border-[#242019]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F3EDE2] hover:text-[#D99B38] transition-colors whitespace-nowrap shrink-0"
        >
          Nelson Edewor
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B7AEA0]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F3EDE2] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D99B38]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onExploreClick}
            className="px-4 py-2 text-xs font-semibold tracking-wide bg-[#D99B38] text-[#0B0A08] hover:bg-[#E7AD50] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B38]"
          >
            Explore Works
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 text-[#F3EDE2] hover:text-[#D99B38] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#242019] bg-[#0B0A08] px-5 py-4 flex flex-wrap gap-x-6 gap-y-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm text-[#B7AEA0] hover:text-[#F3EDE2] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      {/* Subtle reading progress hairline */}
      <div className="h-[1px] w-full bg-[#1C1813]">
        <div
          className="h-full bg-[#D99B38] transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
    </header>
  );
}
