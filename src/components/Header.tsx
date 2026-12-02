import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Calendar,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { Link, useNavigate, useLocation } from '../lib/router';
import { usePractice } from '../context/PracticeContext';
import { MindRestoreLogo } from './MindRestoreLogo';

const ConditionsDropdownMenu = React.lazy(() =>
  import('./HeaderMenus').then((m) => ({ default: m.ConditionsDropdownMenu }))
);
const CitiesDropdownMenu = React.lazy(() =>
  import('./HeaderMenus').then((m) => ({ default: m.CitiesDropdownMenu }))
);
const AboutDropdownMenu = React.lazy(() =>
  import('./HeaderMenus').then((m) => ({ default: m.AboutDropdownMenu }))
);
const MobileMenuDrawer = React.lazy(() =>
  import('./HeaderMenus').then((m) => ({ default: m.MobileMenuDrawer }))
);

export const Header: React.FC = () => {
  const {
    settings,
    openAppointment,
    getPhoneCallLink,
    getWhatsAppLink,
    activeConditionPage,
    activeCityPage,
  } = usePractice();

  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Desktop dropdown states
  const [conditionsDropdownOpen, setConditionsDropdownOpen] = useState(false);
  const [citiesDropdownOpen, setCitiesDropdownOpen] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);

  // Mobile submenus
  const [mobileConditionsOpen, setMobileConditionsOpen] = useState(false);
  const [mobileCitiesOpen, setMobileCitiesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const scrolledRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const isScrolled = window.scrollY > 20;
        if (isScrolled !== scrolledRef.current) {
          scrolledRef.current = isScrolled;
          setScrolled(isScrolled);
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close dropdowns on click outside or escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setConditionsDropdownOpen(false);
        setCitiesDropdownOpen(false);
        setAboutDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConditionsDropdownOpen(false);
        setCitiesDropdownOpen(false);
        setAboutDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setConditionsDropdownOpen(false);
    setCitiesDropdownOpen(false);
    setAboutDropdownOpen(false);

    if (href === '#home' || href === '/' || href === '') {
      if (location.pathname !== '/') {
        navigate('/');
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (href.startsWith('/')) {
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const anchor = href.startsWith('#') ? href : `#${href.replace(/^\//, '')}`;
    if (location.pathname !== '/') {
      navigate(`/${anchor}`);
    } else {
      setTimeout(() => {
        const element = document.querySelector(anchor);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    }
  };

  const handleSelectCondition = (slug: string) => {
    setConditionsDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate(`/condition/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCity = (slug: string) => {
    setCitiesDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate(`/city/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 w-full ${
        scrolled
          ? 'bg-[#F8F7F2]/95 backdrop-blur-md border-b border-[#1C433E]/10 shadow-xs'
          : 'bg-[#F8F7F2] border-b border-[#1C433E]/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Life Reset Pakistan Official Logo */}
          <div className="flex items-center">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex items-center transition-opacity hover:opacity-95 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C433E]"
              aria-label="Life Reset Pakistan - Home"
            >
              <MindRestoreLogo variant="horizontal" size="md" priority />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-5 text-[14px] font-medium text-[#243333]">
            {/* 1. CONDITIONS MEGA DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => {
                setConditionsDropdownOpen(true);
                setCitiesDropdownOpen(false);
                setAboutDropdownOpen(false);
              }}
              onMouseLeave={() => setConditionsDropdownOpen(false)}
            >
              <button
                onClick={() => setConditionsDropdownOpen(!conditionsDropdownOpen)}
                aria-expanded={conditionsDropdownOpen}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold tracking-wide ${
                  conditionsDropdownOpen || activeConditionPage
                    ? 'bg-[#112A27] text-white shadow-md border border-[#D8B878]/30'
                    : 'text-[#1C433E] hover:bg-[#EAF2ED]'
                }`}
              >
                <span>Conditions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    conditionsDropdownOpen
                      ? 'rotate-180 text-[#D8B878]'
                      : activeConditionPage
                      ? 'text-[#D8B878]'
                      : 'text-[#1C433E]'
                  }`}
                />
              </button>

              {conditionsDropdownOpen && (
                <React.Suspense fallback={null}>
                  <ConditionsDropdownMenu
                    activeConditionSlug={activeConditionPage?.slug}
                    onSelectCondition={handleSelectCondition}
                    onBrowseAll={() => handleNavClick({ preventDefault: () => {} } as any, '#conditions')}
                  />
                </React.Suspense>
              )}
            </div>

            {/* 2. CITIES DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => {
                setCitiesDropdownOpen(true);
                setConditionsDropdownOpen(false);
                setAboutDropdownOpen(false);
              }}
              onMouseLeave={() => setCitiesDropdownOpen(false)}
            >
              <button
                onClick={() => setCitiesDropdownOpen(!citiesDropdownOpen)}
                aria-expanded={citiesDropdownOpen}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium ${
                  citiesDropdownOpen || activeCityPage
                    ? 'bg-[#112A27] text-white shadow-md border border-[#D8B878]/30'
                    : 'text-[#243333] hover:text-[#1C433E] hover:bg-[#EAF2ED]'
                }`}
              >
                <span>Cities</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    citiesDropdownOpen
                      ? 'rotate-180 text-[#D8B878]'
                      : activeCityPage
                      ? 'text-[#D8B878]'
                      : 'text-[#286C6A]'
                  }`}
                />
              </button>

              {citiesDropdownOpen && (
                <React.Suspense fallback={null}>
                  <CitiesDropdownMenu
                    activeCitySlug={activeCityPage?.slug}
                    onSelectCity={handleSelectCity}
                  />
                </React.Suspense>
              )}
            </div>

            {/* 3. PRICING */}
            <a
              href="/plans-and-pricing"
              onClick={(e) => handleNavClick(e, '/plans-and-pricing')}
              className="px-3 py-2 text-xs sm:text-[13px] font-medium text-[#243333] hover:text-[#1C433E]"
            >
              Plans & Pricing
            </a>

            {/* 4. BLOG */}
            <a
              href="/blog"
              onClick={(e) => handleNavClick(e, '/blog')}
              className="px-3 py-2 text-xs sm:text-[13px] font-medium text-[#243333] hover:text-[#1C433E]"
            >
              Blog
            </a>

            {/* 5. FAQ */}
            <a
              href="/faq"
              onClick={(e) => handleNavClick(e, '/faq')}
              className="px-3 py-2 text-xs sm:text-[13px] font-medium text-[#243333] hover:text-[#1C433E]"
            >
              FAQ
            </a>

            {/* 6. ABOUT DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => {
                setAboutDropdownOpen(true);
                setConditionsDropdownOpen(false);
                setCitiesDropdownOpen(false);
              }}
              onMouseLeave={() => setAboutDropdownOpen(false)}
            >
              <button
                onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
                aria-expanded={aboutDropdownOpen}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium ${
                  aboutDropdownOpen
                    ? 'bg-[#112A27] text-white shadow-md border border-[#D8B878]/30'
                    : 'text-[#243333] hover:text-[#1C433E] hover:bg-[#EAF2ED]'
                }`}
              >
                <span>About</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    aboutDropdownOpen ? 'rotate-180 text-[#D8B878]' : 'text-[#286C6A]'
                  }`}
                />
              </button>

              {aboutDropdownOpen && (
                <React.Suspense fallback={null}>
                  <AboutDropdownMenu onNavClick={handleNavClick} />
                </React.Suspense>
              )}
            </div>
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getPhoneCallLink()}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#1C433E] hover:text-[#14322e] border border-[#1C433E]/20 rounded-xl hover:border-[#1C433E] hover:bg-[#EAF2ED] whitespace-nowrap shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#1C433E]" />
              <span>CALL US</span>
            </a>

            <a
              href={getWhatsAppLink('Hello Life Reset Pakistan, I would like to book a confidential consultation.')}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide text-white bg-[#1C433E] hover:bg-[#153430] rounded-xl shadow-xs hover:shadow-md transition-transform whitespace-nowrap active:scale-[0.98]"
            >
              <Calendar className="w-3.5 h-3.5 text-[#D8B878]" />
              <span>BOOK AN APPOINTMENT</span>
            </a>
          </div>

          {/* Mobile hamburger menu toggle & Book button */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={() => openAppointment()}
              className="sm:hidden min-h-[48px] min-w-[48px] px-4 py-2.5 inline-flex items-center justify-center text-xs font-semibold text-white bg-[#1C433E] hover:bg-[#14322e] rounded-xl shadow-xs transition-transform active:scale-[0.98] cursor-pointer"
              aria-label="Book appointment"
            >
              BOOK
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[48px] min-w-[48px] p-2.5 rounded-xl text-[#243333] hover:bg-black/5 active:bg-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C433E] flex items-center justify-center cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#1C433E]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Lazy-loaded on open) */}
      {mobileMenuOpen && (
        <React.Suspense fallback={null}>
          <MobileMenuDrawer
            mobileConditionsOpen={mobileConditionsOpen}
            setMobileConditionsOpen={setMobileConditionsOpen}
            mobileCitiesOpen={mobileCitiesOpen}
            setMobileCitiesOpen={setMobileCitiesOpen}
            onClose={() => setMobileMenuOpen(false)}
            onSelectCondition={handleSelectCondition}
            onSelectCity={handleSelectCity}
            onNavClick={handleNavClick}
            phoneCallLink={getPhoneCallLink()}
            phoneDisplay={settings.phoneDisplay}
            whatsappLink={getWhatsAppLink('Hello Life Reset Pakistan, I would like to book a confidential consultation.')}
          />
        </React.Suspense>
      )}
    </header>
  );
};
