import React from 'react';
import {
  Phone,
  Calendar,
  X,
  ChevronDown,
  ChevronRight,
  Shield,
  Sparkles,
} from 'lucide-react';
import { MindRestoreEmblem } from './MindRestoreLogo';
import { HEADER_CONDITIONS, HEADER_CITIES } from '../data/headerNavData';

const commonConcerns = HEADER_CONDITIONS.filter((c) => c.category === 'common-concerns');
const specialisedCare = HEADER_CONDITIONS.filter((c) => c.category === 'specialised-care');

interface ConditionsDropdownMenuProps {
  activeConditionSlug?: string;
  onSelectCondition: (slug: string) => void;
  onBrowseAll: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const ConditionsDropdownMenu: React.FC<ConditionsDropdownMenuProps> = ({
  activeConditionSlug,
  onSelectCondition,
  onBrowseAll,
}) => (
  <div
    className="absolute top-full left-0 mt-1.5 w-[630px] bg-[#112A27] text-white rounded-2xl shadow-2xl border border-[#1C433E]/80 p-7 z-50"
    style={{ boxShadow: '0 25px 50px -12px rgba(17, 42, 39, 0.65)' }}
  >
    <div className="grid grid-cols-2 gap-8 text-left">
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#1C433E]">
          <span className="text-[11px] font-bold tracking-wider text-[#D8B878] uppercase flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-[#D8B878]" />
            <span>COMMON CONCERNS</span>
          </span>
          <span className="text-[10px] text-[#D1E2DA] font-medium">8 Separate Pages</span>
        </div>
        <ul className="space-y-1">
          {commonConcerns.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onSelectCondition(item.slug)}
                className={`w-full text-left py-1.5 px-2.5 rounded-lg text-xs sm:text-[13px] font-normal flex items-center justify-between group ${
                  activeConditionSlug === item.slug
                    ? 'bg-[#1C433E] text-[#D8B878] font-semibold'
                    : 'text-[#E2ECE7] hover:text-white hover:bg-[#1C433E]/60'
                }`}
              >
                <span>{item.title}</span>
                <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 text-[#D8B878] transition-[transform,opacity]" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#1C433E]">
          <span className="text-[11px] font-bold tracking-wider text-[#D8B878] uppercase flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-[#D8B878]" />
            <span>SPECIALISED CARE</span>
          </span>
          <span className="text-[10px] text-[#D1E2DA] font-medium">11 Separate Pages</span>
        </div>
        <ul className="space-y-1">
          {specialisedCare.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onSelectCondition(item.slug)}
                className={`w-full text-left py-1.5 px-2.5 rounded-lg text-xs sm:text-[13px] font-normal flex items-center justify-between group ${
                  activeConditionSlug === item.slug
                    ? 'bg-[#1C433E] text-[#D8B878] font-semibold'
                    : 'text-[#E2ECE7] hover:text-white hover:bg-[#1C433E]/60'
                }`}
              >
                <span>{item.title}</span>
                <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 text-[#D8B878] transition-[transform,opacity]" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="mt-5 pt-3.5 border-t border-[#1C433E] flex items-center justify-between text-[11px] text-[#A3C2B1]">
      <span className="flex items-center gap-1.5">
        <MindRestoreEmblem className="w-3.5 h-3.5" sizes="14px" colorTheme="light" />
        <span>Every session is 100% confidential under clinical ethics</span>
      </span>
      <button onClick={onBrowseAll} className="text-[#D8B878] hover:underline font-semibold">
        Browse All 19 Tracks →
      </button>
    </div>
  </div>
);

interface CitiesDropdownMenuProps {
  activeCitySlug?: string;
  onSelectCity: (slug: string) => void;
}

export const CitiesDropdownMenu: React.FC<CitiesDropdownMenuProps> = ({
  activeCitySlug,
  onSelectCity,
}) => (
  <div
    className="absolute top-full left-0 mt-1.5 w-80 bg-[#112A27] text-white rounded-2xl shadow-2xl border border-[#1C433E]/80 p-4 z-50 text-left"
    style={{ boxShadow: '0 25px 50px -12px rgba(17, 42, 39, 0.65)' }}
  >
    <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#1C433E]">
      <span className="text-[10px] font-bold uppercase tracking-wider text-[#D8B878]">
        PAKISTAN &amp; GLOBAL TELEHEALTH
      </span>
      <span className="text-[10px] text-[#D1E2DA]">Dedicated Pages</span>
    </div>

    <div className="space-y-1">
      {HEADER_CITIES.map((city) => (
        <button
          key={city.id}
          onClick={() => onSelectCity(city.slug)}
          className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between group ${
            activeCitySlug === city.slug
              ? 'bg-[#1C433E] text-[#D8B878]'
              : 'hover:bg-[#1C433E]/60 text-[#E2ECE7]'
          }`}
        >
          <div>
            <span className="text-xs font-bold block group-hover:text-white">{city.name}</span>
            <span className="text-[10px] text-[#D1E2DA] block">Online Tele-Mental Health</span>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-[#D8B878] opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      ))}
    </div>
  </div>
);

interface AboutDropdownMenuProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export const AboutDropdownMenu: React.FC<AboutDropdownMenuProps> = ({ onNavClick }) => (
  <div
    className="absolute top-full left-0 mt-1.5 w-64 bg-[#112A27] text-white rounded-2xl shadow-2xl border border-[#1C433E]/80 p-3.5 z-50 text-left space-y-1"
    style={{ boxShadow: '0 25px 50px -12px rgba(17, 42, 39, 0.65)' }}
  >
    <span className="text-[10px] font-bold uppercase tracking-wider text-[#D8B878] block px-2 pb-1.5 border-b border-[#1C433E]">
      ABOUT LIFE RESET PAKISTAN
    </span>
    <a
      href="#about"
      onClick={(e) => onNavClick(e, '#about')}
      className="block p-2 rounded-xl hover:bg-[#1C433E] text-xs font-medium text-[#E2ECE7] hover:text-[#D8B878]"
    >
      Our Philosophy &amp; Care
    </a>
    <a
      href="#how-it-works"
      onClick={(e) => onNavClick(e, '#how-it-works')}
      className="block p-2 rounded-xl hover:bg-[#1C433E] text-xs font-medium text-[#E2ECE7] hover:text-[#D8B878]"
    >
      How Care Works
    </a>
    <a
      href="#services"
      onClick={(e) => onNavClick(e, '#services')}
      className="block p-2 rounded-xl hover:bg-[#1C433E] text-xs font-medium text-[#E2ECE7] hover:text-[#D8B878]"
    >
      Clinical Services
    </a>
  </div>
);

interface MobileMenuDrawerProps {
  mobileConditionsOpen: boolean;
  setMobileConditionsOpen: (v: boolean) => void;
  mobileCitiesOpen: boolean;
  setMobileCitiesOpen: (v: boolean) => void;
  onClose: () => void;
  onSelectCondition: (slug: string) => void;
  onSelectCity: (slug: string) => void;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  phoneCallLink: string;
  phoneDisplay: string;
  whatsappLink: string;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  mobileConditionsOpen,
  setMobileConditionsOpen,
  mobileCitiesOpen,
  setMobileCitiesOpen,
  onClose,
  onSelectCondition,
  onSelectCity,
  onNavClick,
  phoneCallLink,
  phoneDisplay,
  whatsappLink,
}) => (
  <div className="xl:hidden border-b border-[#1C433E]/10 bg-[#F8F7F2] px-6 py-4 space-y-4 max-h-[85vh] overflow-y-auto">
    <div className="flex items-center justify-between pb-3 border-b border-[#1C433E]/10">
      <span className="text-xs font-semibold uppercase tracking-wider text-[#1C433E]">
        Life Reset Pakistan Menu
      </span>
      <button
        type="button"
        onClick={onClose}
        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-[#243333] hover:text-[#1C433E] hover:bg-[#EAF2ED] cursor-pointer"
        aria-label="Close menu"
      >
        <X className="w-4 h-4" />
        <span>Close</span>
      </button>
    </div>

    <nav className="flex flex-col space-y-2 text-left">
      <div className="border-b border-[#1C433E]/10 pb-2">
        <button
          onClick={() => setMobileConditionsOpen(!mobileConditionsOpen)}
          className="w-full min-h-[44px] flex items-center justify-between text-base font-semibold text-[#1C433E] py-2.5"
        >
          <span>Conditions (19 Separate Pages)</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              mobileConditionsOpen ? 'rotate-180 text-[#D8B878]' : ''
            }`}
          />
        </button>

        {mobileConditionsOpen && (
          <div className="pl-2 pt-2 space-y-4 text-xs">
            <div>
              <span className="font-bold text-[#D8B878] tracking-wider uppercase block mb-1.5">
                COMMON CONCERNS (8 Tracks)
              </span>
              <ul className="space-y-0.5 text-[#243333]">
                {commonConcerns.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => onSelectCondition(c.slug)}
                      className="w-full min-h-[44px] text-left py-2 px-1 text-neutral-800 hover:text-[#1C433E] flex items-center"
                    >
                      • {c.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="font-bold text-[#D8B878] tracking-wider uppercase block mb-1.5">
                SPECIALISED CARE (11 Tracks)
              </span>
              <ul className="space-y-0.5 text-[#243333]">
                {specialisedCare.map((c) => (
                  <li key={c.id}>
                    <button
                      onClick={() => onSelectCondition(c.slug)}
                      className="w-full min-h-[44px] text-left py-2 px-1 text-neutral-800 hover:text-[#1C433E] flex items-center"
                    >
                      • {c.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="border-b border-[#1C433E]/10 pb-2">
        <button
          onClick={() => setMobileCitiesOpen(!mobileCitiesOpen)}
          className="w-full min-h-[44px] flex items-center justify-between text-base font-semibold text-[#1C433E] py-2.5"
        >
          <span>Cities &amp; Global Telehealth</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              mobileCitiesOpen ? 'rotate-180 text-[#D8B878]' : ''
            }`}
          />
        </button>

        {mobileCitiesOpen && (
          <div className="pl-3 pt-1 space-y-0.5 text-xs">
            {HEADER_CITIES.map((city) => (
              <button
                key={city.id}
                onClick={() => onSelectCity(city.slug)}
                className="w-full min-h-[44px] text-left py-2 px-1 text-neutral-800 hover:text-[#1C433E] flex items-center"
              >
                {city.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <a
        href="/plans-and-pricing"
        onClick={(e) => onNavClick(e, '/plans-and-pricing')}
        className="text-base font-medium text-[#243333] min-h-[48px] py-3 flex items-center border-b border-[#1C433E]/10 hover:text-[#1C433E]"
      >
        Plans &amp; Pricing
      </a>

      <a
        href="/blog"
        onClick={(e) => onNavClick(e, '/blog')}
        className="text-base font-medium text-[#243333] min-h-[48px] py-3 flex items-center border-b border-[#1C433E]/10 hover:text-[#1C433E]"
      >
        Blog &amp; Articles
      </a>

      <a
        href="/faq"
        onClick={(e) => onNavClick(e, '/faq')}
        className="text-base font-medium text-[#243333] min-h-[48px] py-3 flex items-center border-b border-[#1C433E]/10 hover:text-[#1C433E]"
      >
        FAQ
      </a>

      <a
        href="#about"
        onClick={(e) => onNavClick(e, '#about')}
        className="text-base font-medium text-[#243333] min-h-[48px] py-3 flex items-center border-b border-[#1C433E]/10 hover:text-[#1C433E]"
      >
        About Life Reset Pakistan
      </a>
    </nav>

    <div className="pt-2 flex flex-col gap-2.5">
      <a
        href={phoneCallLink}
        className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3 px-4 border border-[#1C433E]/20 text-[#1C433E] rounded-xl text-xs font-semibold"
      >
        <Phone className="w-4 h-4" />
        <span>Call: {phoneDisplay}</span>
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClose}
        className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3 px-4 bg-[#1C433E] text-white rounded-xl text-xs font-semibold shadow-xs"
      >
        <Calendar className="w-4 h-4 text-[#D8B878]" />
        <span>BOOK AN APPOINTMENT</span>
      </a>
    </div>
  </div>
);
