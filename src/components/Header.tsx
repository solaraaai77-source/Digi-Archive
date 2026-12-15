import { useState, useRef, useEffect } from 'react';
import type { CameraModel, PageId } from '../data/cameras';
import { PixelCameraIcon, PixelStarIcon, PixelSparkleIcon } from './PixelIcons';

interface HeaderProps {
  activePage: PageId;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cameras: CameraModel[];
  onSelectCameraFromSearch: (camera: CameraModel) => void;
  onNavigatePage: (page: PageId) => void;
  compareCount: number;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'camera', label: 'CAMERA' },
  { id: 'compare', label: 'COMPARE' },
  { id: 'guide', label: 'GUIDE' },
];

export function Header({
  activePage,
  searchQuery,
  onSearchChange,
  cameras,
  onSelectCameraFromSearch,
  onNavigatePage,
  compareCount,
}: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const quickMatches = trimmedQuery
    ? cameras
        .filter(
          (cam) =>
            cam.name.toLowerCase().includes(trimmedQuery) ||
            cam.altName.toLowerCase().includes(trimmedQuery) ||
            cam.brand.toLowerCase().includes(trimmedQuery) ||
            cam.series.toLowerCase().includes(trimmedQuery) ||
            cam.colorToneLabel.toLowerCase().includes(trimmedQuery) ||
            cam.bodyColorLabel.toLowerCase().includes(trimmedQuery) ||
            cam.sensorType.toLowerCase().includes(trimmedQuery)
        )
        .slice(0, 8)
    : [];

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileMenuOpen(false);
    onNavigatePage('camera');
  };

  const handleMobileNav = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigatePage(page);
  };

  return (
    <header ref={headerRef} className="bg-white border-b-2 border-win-border relative">
      {/* Top 2000s White & Bright Gray Header */}
      <div
        className="px-3.5 sm:px-6 py-3 sm:py-4 border-b border-win-border"
        style={{
          background:
            'linear-gradient(180deg, #FFFFFF 0%, #F7F9FB 55%, #EBEEF3 100%)',
        }}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleMobileNav('home');
              }}
              className="flex items-center gap-2 sm:gap-2.5 group min-w-0 min-h-[44px] md:min-h-0"
            >
              <span className="p-1 sm:p-1.5 bg-white border-2 border-win-border inline-flex items-center justify-center shrink-0">
                <PixelCameraIcon className="w-6 h-6 sm:w-7 sm:h-7" />
              </span>
              <span className="font-pixel text-lg sm:text-2xl font-bold tracking-tight text-navy-ink whitespace-nowrap truncate">
                Digi Archive
              </span>
            </a>
            <PixelStarIcon className="w-4 h-4 animate-twinkle shrink-0 hidden sm:inline-block" />
          </div>

          {/* Desktop Welcome Badge (hidden on mobile to reduce clutter and keep Logo + Hamburger on one line) */}
          <div className="hidden md:flex items-center gap-1.5 bg-white border border-sky-bar px-3 py-1.5 shrink-0">
            <PixelSparkleIcon className="w-3.5 h-3.5 animate-twinkle-delay shrink-0" />
            <span className="font-pixel text-xs sm:text-sm text-sky-deep whitespace-nowrap">
              Welcome to Digi Archive!
            </span>
            <PixelSparkleIcon className="w-3.5 h-3.5 animate-twinkle shrink-0" />
          </div>

          {/* Mobile Hamburger Menu Button (>= 44px touch target, single line with Logo) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className={`md:hidden mobile-touch-target px-3 flex items-center justify-center gap-1.5 text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
              mobileMenuOpen ? 'retro-btn-primary' : 'retro-btn'
            }`}
          >
            <span className="text-base leading-none" aria-hidden="true">
              {mobileMenuOpen ? '✕' : '☰'}
            </span>
            <span>메뉴</span>
          </button>
        </div>
      </div>

      {/* Mobile Collapsible Hamburger Menu Panel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="모바일 주요 메뉴"
          className="md:hidden bg-[#F8FAFC] border-b-2 border-win-border px-3.5 py-2.5 space-y-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileNav(item.id);
                }}
                className={`mobile-touch-row w-full px-3 py-2 flex items-center justify-between text-[15px] font-pixel tracking-wide ${
                  isActive
                    ? 'bg-[#E3EFF9] border border-sky-bar text-navy-ink font-bold no-underline'
                    : 'bg-white border border-win-border retro-link'
                }`}
              >
                <span>[{item.label}]</span>
                <span className="font-sans text-xs font-bold text-sky-deep">
                  {item.id === 'camera' && `${cameras.length}종`}
                  {item.id === 'compare' &&
                    (compareCount > 0 ? `${compareCount}대 선택됨` : '사양 비교')}
                  {item.id === 'home' && '메인'}
                  {item.id === 'guide' && '구매·센서 가이드'}
                </span>
              </a>
            );
          })}
        </nav>
      )}

      {/* Classic 2000s Menu (Desktop/Tablet >= 768px) & Retro Search Bar Strip */}
      <div className="bg-[#F8FAFC] px-3.5 sm:px-6 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5 md:gap-3 border-t border-white tablet-wrap-bar">
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm"
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activePage === item.id;
            return (
              <div key={item.id} className="flex items-center gap-2.5">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage(item.id);
                  }}
                  className={`font-pixel tracking-wide whitespace-nowrap shrink-0 px-1.5 py-0.5 ${
                    isActive
                      ? 'bg-[#E3EFF9] border border-sky-bar text-navy-ink font-bold no-underline'
                      : 'retro-link'
                  }`}
                >
                  [{item.label}]
                  {item.id === 'camera' && (
                    <span className="ml-1 font-sans text-[11px] font-normal text-sky-deep">
                      ({cameras.length})
                    </span>
                  )}
                  {item.id === 'compare' && compareCount > 0 && (
                    <span className="ml-1 font-sans text-xs font-bold text-link-hover no-underline inline-block">
                      ({compareCount})
                    </span>
                  )}
                </a>
                {idx < NAV_ITEMS.length - 1 && (
                  <span className="text-win-border select-none" aria-hidden="true">
                    |
                  </span>
                )}
              </div>
            );
          })}
        </nav>

        {/* Retro Search Input + Beveled 3D Search Button (Full-width below Logo/Menu on Mobile) */}
        <div ref={searchWrapperRef} className="relative w-full md:w-auto">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            aria-label="카메라 검색"
            className="flex items-center gap-1.5 w-full"
          >
            <label
              htmlFor="retro-search-input"
              className="hidden md:inline text-xs font-bold text-navy-ink whitespace-nowrap shrink-0"
            >
              검색:
            </label>
            <input
              id="retro-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setSearchFocused(true);
              }}
              onFocus={() => setSearchFocused(true)}
              placeholder="기종명, 브랜드, 색감 검색"
              className="retro-inset h-11 md:h-8 px-3 md:px-2.5 text-sm md:text-xs text-ink placeholder:text-[#64748B] flex-1 min-w-0 md:w-52 focus:outline-none focus:bg-[#FFFFF0]"
            />
            <button
              type="submit"
              className="retro-btn h-11 md:h-8 min-w-[52px] px-3.5 md:px-3 text-sm md:text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
            >
              검색
            </button>
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="retro-btn h-11 md:h-8 min-w-[44px] px-2.5 md:px-2 text-sm md:text-xs whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="검색어 지우기"
              >
                지우기
              </button>
            )}
          </form>

          {/* Classic Dropdown Search Matches */}
          {searchFocused && trimmedQuery.length > 0 && (
            <div className="absolute left-0 right-0 md:left-auto md:right-0 mt-1 w-full md:w-84 bg-white border-2 border-win-border z-50">
              <div className="px-3 py-2 md:px-2.5 md:py-1.5 bg-sky-mid/50 border-b border-win-border flex flex-wrap items-center justify-between gap-2 text-sm md:text-xs">
                <span className="font-bold text-navy-ink">
                  빠른 검색 ({quickMatches.length}건)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchFocused(false);
                    onNavigatePage('camera');
                  }}
                  className="retro-link text-sm md:text-xs cursor-pointer"
                >
                  전체 목록 보기
                </button>
              </div>
              {quickMatches.length > 0 ? (
                <ul className="divide-y divide-sky-mid/60 max-h-80 overflow-y-auto">
                  {quickMatches.map((cam) => (
                    <li key={cam.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchFocused(false);
                          onSelectCameraFromSearch(cam);
                        }}
                        className="w-full min-h-[44px] md:min-h-0 text-left px-3 py-2.5 md:py-2 hover:bg-sky-light flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm md:text-xs font-bold text-link-blue underline truncate">
                            {cam.name}
                          </p>
                          <p className="text-xs md:text-[11px] text-muted truncate">
                            {cam.brand} · {cam.releaseYear}년 · {cam.colorToneLabel}
                          </p>
                        </div>
                        <span className="font-mono text-sm text-navy-ink shrink-0">
                          {cam.megapixelsNum.toFixed(1)}MP
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-4 text-sm md:text-xs text-muted text-center">
                  일치하는 카메라가 없습니다.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
