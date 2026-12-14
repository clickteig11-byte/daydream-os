import React, { useEffect, useState } from 'react';

interface NavbarProps {
  onOpenGetStarted: () => void;
}

export const DaydreamLogoMark: React.FC<{ accentHex?: string }> = ({ accentHex = '#FF5A1F' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 36 28"
    className="w-7 h-5 sm:w-8 sm:h-6 shrink-0"
    fill="none"
  >
    <path
      d="M9.5 23h17.2a6.3 6.3 0 0 0 .9-12.53A8.5 8.5 0 0 0 11.4 8.5a7.2 7.2 0 0 0-1.9 14.5Z"
      fill="#121821"
    />
    <path
      d="M27.5 2.5 29 6l3.5 1.5L29 9l-1.5 3.5L26 9l-3.5-1.5L26 6l1.5-3.5Z"
      fill={accentHex}
      className="transition-colors duration-300"
    />
  </svg>
);

export const Navbar: React.FC<NavbarProps & { accentHex: string }> = ({
  onOpenGetStarted,
  accentHex,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-[#DCEBFA]/75 backdrop-blur-md border-b border-[#121821]/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="dd-nav-enter max-w-[1280px] mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 sm:gap-6"
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2 text-[#121821] font-extrabold tracking-[-0.025em] text-[14px] sm:text-[16px] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121821] rounded-lg px-1 py-0.5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98]"
        >
          <span className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:-rotate-3">
            <DaydreamLogoMark accentHex={accentHex} />
          </span>
          <span>DAYDREAM</span>
        </a>

        <div className="flex items-center gap-3.5 sm:gap-8 text-[12px] sm:text-[14px] font-semibold text-[#121821]/85">
          <a
            href="#product"
            className="hidden sm:inline-block hover:text-[#121821] transition-[color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap"
          >
            Product
          </a>
          <a
            href="#templates"
            className="hover:text-[#121821] transition-[color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap"
          >
            Templates
          </a>
          <a
            href="#customers"
            className="hidden md:inline-block hover:text-[#121821] transition-[color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap"
          >
            Customers
          </a>
          <a
            href="#pricing"
            className="hover:text-[#121821] transition-[color,transform] duration-200 hover:-translate-y-0.5 whitespace-nowrap"
          >
            Pricing
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenGetStarted}
          className="bg-[#121821] hover:bg-[#1E293B] text-white font-semibold text-[11.5px] sm:text-[13.5px] px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-[transform,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,24,33,0.2)] active:translate-y-0 active:scale-[0.97] whitespace-nowrap shrink-0 shadow-[0_6px_18px_rgba(18,24,33,0.14)]"
        >
          <span className="sm:hidden">Get Started</span>
          <span className="hidden sm:inline">Get Started Free</span>
        </button>
      </nav>
    </header>
  );
};
