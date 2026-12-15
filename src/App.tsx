import { useState, useMemo, useEffect } from 'react';
import {
  BRANDS,
  CAMERAS,
  type BodyColorId,
  type Brand,
  type CameraModel,
  type ColorToneId,
  type PageId,
  type PriceTierId,
  type PurposeId,
  type YearRangeId,
} from './data/cameras';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ToneAndPurposeSection } from './components/ToneAndPurposeSection';
import { FeaturedCamerasSection } from './components/FeaturedCamerasSection';
import {
  CameraCatalogSection,
  type SensorFilter,
  type SortOption,
} from './components/CameraCatalogSection';
import { CompareSection } from './components/CompareSection';
import { GuideSection } from './components/GuideSection';
import { CameraDetailModal } from './components/CameraDetailModal';
import { Footer } from './components/Footer';

const DEFAULT_COMPARE_IDS = [
  'canon-ixy-55',
  'sony-cybershot-t70',
  'fuji-finepix-f31fd',
];

const STORAGE_KEY = 'digi-archive-compare-ids';

const VALID_PAGES: PageId[] = ['home', 'camera', 'compare', 'guide'];

function parseHashPage(): PageId {
  const raw = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.includes(raw as PageId) ? (raw as PageId) : 'home';
}

function matchesYearRange(year: number, range: YearRangeId): boolean {
  switch (range) {
    case '1999-2002':
      return year >= 1999 && year <= 2002;
    case '2003-2005':
      return year >= 2003 && year <= 2005;
    case '2006-2008':
      return year >= 2006 && year <= 2008;
    case '2009-2012':
      return year >= 2009 && year <= 2012;
    case 'all':
    default:
      return true;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashPage());

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<Brand | 'all'>('all');
  const [selectedYearRange, setSelectedYearRange] = useState<YearRangeId>('all');
  const [selectedColorTone, setSelectedColorTone] = useState<ColorToneId | 'all'>('all');
  const [selectedPriceTier, setSelectedPriceTier] = useState<PriceTierId | 'all'>('all');
  const [selectedSensor, setSelectedSensor] = useState<SensorFilter>('all');
  const [selectedBodyColor, setSelectedBodyColor] = useState<BodyColorId | 'all'>('all');
  const [selectedPurpose, setSelectedPurpose] = useState<PurposeId | 'all'>('all');
  const [onlyUltraSlim, setOnlyUltraSlim] = useState(false);
  const [onlyUniqueDesign, setOnlyUniqueDesign] = useState(false);
  const [onlyBeginnerPick, setOnlyBeginnerPick] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const [detailCamera, setDetailCamera] = useState<CameraModel | null>(null);
  const [compareWarning, setCompareWarning] = useState<string | null>(null);

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed
            .filter((id): id is string => typeof id === 'string' && CAMERAS.some((c) => c.id === id))
            .slice(0, 3);
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_COMPARE_IDS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // Ignore storage write errors
    }
  }, [compareIds]);

  useEffect(() => {
    const pageTitles: Record<PageId, string> = {
      home: 'Digi Archive - Welcome to Vintage Digital Camera Archive!',
      camera: `CAMERA (${CAMERAS.length}종) - Digi Archive`,
      compare: 'COMPARE (사양 비교) - Digi Archive',
      guide: 'GUIDE (입문자 가이드) - Digi Archive',
    };
    document.title = pageTitles[activePage];
  }, [activePage]);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState({ page: activePage }, '', `#${activePage}`);
    }

    const syncFromHistory = (event?: PopStateEvent) => {
      const statePage = event?.state?.page;
      const nextPage =
        typeof statePage === 'string' && VALID_PAGES.includes(statePage as PageId)
          ? (statePage as PageId)
          : parseHashPage();
      setActivePage(nextPage);
      setDetailCamera(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const onHashChange = () => syncFromHistory();
    window.addEventListener('popstate', syncFromHistory);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', syncFromHistory);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const navigateToPage = (page: PageId) => {
    setDetailCamera(null);
    if (page !== activePage) {
      setActivePage(page);
      window.history.pushState({ page }, '', `#${page}`);
    } else if (window.location.hash !== `#${page}`) {
      window.history.replaceState({ page }, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const brandCounts = useMemo(() => {
    const counts = {} as Record<Brand, number>;
    for (const brand of BRANDS) {
      counts[brand] = CAMERAS.filter((c) => c.brand === brand).length;
    }
    return counts;
  }, []);

  const featuredCameras = useMemo(
    () => CAMERAS.filter((cam) => cam.featured),
    []
  );

  const filteredAndSortedCameras = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = CAMERAS.filter((cam) => {
      if (selectedBrand !== 'all' && cam.brand !== selectedBrand) return false;
      if (!matchesYearRange(cam.releaseYear, selectedYearRange)) return false;
      if (selectedColorTone !== 'all' && cam.colorTone !== selectedColorTone) return false;
      if (selectedPriceTier !== 'all' && cam.priceTier !== selectedPriceTier) return false;
      if (selectedSensor !== 'all' && cam.sensorCategory !== selectedSensor) return false;
      if (selectedBodyColor !== 'all' && cam.bodyColorCategory !== selectedBodyColor) return false;
      if (selectedPurpose !== 'all' && !cam.purposes.includes(selectedPurpose)) return false;
      if (onlyUltraSlim && !cam.isUltraSlim) return false;
      if (onlyUniqueDesign && !cam.isUniqueDesign) return false;
      if (onlyBeginnerPick && !cam.isBeginnerPick) return false;

      if (q) {
        const haystack = [
          cam.name,
          cam.altName,
          cam.brand,
          cam.series,
          cam.colorToneLabel,
          cam.bodyColorLabel,
          cam.sensorType,
          cam.opticalZoom,
          cam.memoryCard,
          cam.battery,
          cam.summary,
          String(cam.releaseYear),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'default') return matched;

    return [...matched].sort((a, b) => {
      switch (sortBy) {
        case 'year-desc':
          return b.releaseYear - a.releaseYear || a.name.localeCompare(b.name);
        case 'year-asc':
          return a.releaseYear - b.releaseYear || a.name.localeCompare(b.name);
        case 'mp-desc':
          return b.megapixelsNum - a.megapixelsNum || b.releaseYear - a.releaseYear;
        case 'mp-asc':
          return a.megapixelsNum - b.megapixelsNum || a.releaseYear - b.releaseYear;
        case 'price-asc': {
          if (a.usedPriceMin === null && b.usedPriceMin === null) return 0;
          if (a.usedPriceMin === null) return 1;
          if (b.usedPriceMin === null) return -1;
          return a.usedPriceMin - b.usedPriceMin || a.releaseYear - b.releaseYear;
        }
        case 'price-desc': {
          if (a.usedPriceMin === null && b.usedPriceMin === null) return 0;
          if (a.usedPriceMin === null) return 1;
          if (b.usedPriceMin === null) return -1;
          return b.usedPriceMin - a.usedPriceMin || a.releaseYear - b.releaseYear;
        }
        default:
          return 0;
      }
    });
  }, [
    searchQuery,
    selectedBrand,
    selectedYearRange,
    selectedColorTone,
    selectedPriceTier,
    selectedSensor,
    selectedBodyColor,
    selectedPurpose,
    onlyUltraSlim,
    onlyUniqueDesign,
    onlyBeginnerPick,
    sortBy,
  ]);

  const handleSelectColorToneFromHome = (toneId: ColorToneId) => {
    setSelectedColorTone(toneId);
    navigateToPage('camera');
  };

  const handleSelectPurposeFromHome = (purposeId: PurposeId) => {
    setSelectedPurpose(purposeId);
    navigateToPage('camera');
  };

  const handleSelectBrandShortcut = (brand: Brand) => {
    setSelectedBrand(brand);
    navigateToPage('camera');
  };

  const handleResetFilters = () => {
    setSelectedBrand('all');
    setSelectedYearRange('all');
    setSelectedColorTone('all');
    setSelectedPriceTier('all');
    setSelectedSensor('all');
    setSelectedBodyColor('all');
    setSelectedPurpose('all');
    setOnlyUltraSlim(false);
    setOnlyUniqueDesign(false);
    setOnlyBeginnerPick(false);
    setSortBy('default');
    setSearchQuery('');
  };

  const handleToggleCompare = (cameraId: string) => {
    setCompareWarning(null);
    setCompareIds((prev) => {
      if (prev.includes(cameraId)) {
        return prev.filter((id) => id !== cameraId);
      }
      if (prev.length >= 3) {
        setCompareWarning(
          '비교함에는 최대 3대의 카메라만 담을 수 있습니다. 기존 기종을 해제하거나 COMPARE 페이지에서 교체해 주세요.'
        );
        return prev;
      }
      return [...prev, cameraId];
    });
  };

  const handleUpdateCompareSlot = (slotIndex: number, newCameraId: string) => {
    setCompareWarning(null);
    setCompareIds((prev) => {
      const next = [...prev];
      if (!newCameraId) {
        next.splice(slotIndex, 1);
        return next;
      }
      const filtered = next.filter((id, idx) => idx === slotIndex || id !== newCameraId);
      filtered[slotIndex] = newCameraId;
      return filtered.filter(Boolean).slice(0, 3);
    });
  };

  const handleRemoveCompare = (cameraId: string) => {
    setCompareWarning(null);
    setCompareIds((prev) => prev.filter((id) => id !== cameraId));
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden py-0 sm:py-6 px-0 sm:px-4">
      {/* Centered 2000s Personal Homepage Container over White Starry Background */}
      <div className="w-full max-w-[1120px] mx-auto bg-white border-x-0 sm:border-2 border-[#B9C5D3] sm:outline-1 sm:outline-[#E8EEF5] overflow-x-hidden">
        <Header
          activePage={activePage}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          cameras={CAMERAS}
          onSelectCameraFromSearch={(cam) => setDetailCamera(cam)}
          onNavigatePage={navigateToPage}
          compareCount={compareIds.length}
        />

        <main className="w-full min-w-0">
          {activePage === 'home' && (
            <>
              <HeroSection
                onBrowseCameras={() => navigateToPage('camera')}
                onGoToGuide={() => navigateToPage('guide')}
                onSelectBrandShortcut={handleSelectBrandShortcut}
              />

              <ToneAndPurposeSection
                activeColorTone={selectedColorTone}
                onSelectColorTone={handleSelectColorToneFromHome}
                onSelectPurpose={handleSelectPurposeFromHome}
                onOpenDetail={(cam) => setDetailCamera(cam)}
              />

              <FeaturedCamerasSection
                featuredCameras={featuredCameras}
                totalCount={CAMERAS.length}
                onOpenDetail={(cam) => setDetailCamera(cam)}
                onBrowseAllCameras={() => navigateToPage('camera')}
                onSelectBrand={handleSelectBrandShortcut}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
              />
            </>
          )}

          {activePage === 'camera' && (
            <CameraCatalogSection
              cameras={filteredAndSortedCameras}
              totalCount={CAMERAS.length}
              brandCounts={brandCounts}
              selectedBrand={selectedBrand}
              onBrandChange={setSelectedBrand}
              selectedYearRange={selectedYearRange}
              onYearRangeChange={setSelectedYearRange}
              selectedColorTone={selectedColorTone}
              onColorToneChange={setSelectedColorTone}
              selectedPriceTier={selectedPriceTier}
              onPriceTierChange={setSelectedPriceTier}
              selectedSensor={selectedSensor}
              onSensorChange={setSelectedSensor}
              selectedBodyColor={selectedBodyColor}
              onBodyColorChange={setSelectedBodyColor}
              selectedPurpose={selectedPurpose}
              onPurposeChange={setSelectedPurpose}
              onlyUltraSlim={onlyUltraSlim}
              onToggleUltraSlim={() => setOnlyUltraSlim((v) => !v)}
              onlyUniqueDesign={onlyUniqueDesign}
              onToggleUniqueDesign={() => setOnlyUniqueDesign((v) => !v)}
              onlyBeginnerPick={onlyBeginnerPick}
              onToggleBeginnerPick={() => setOnlyBeginnerPick((v) => !v)}
              sortBy={sortBy}
              onSortChange={setSortBy}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onResetFilters={handleResetFilters}
              onOpenDetail={(cam) => setDetailCamera(cam)}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              compareWarning={compareWarning}
            />
          )}

          {activePage === 'compare' && (
            <CompareSection
              compareIds={compareIds}
              onUpdateSlot={handleUpdateCompareSlot}
              onRemoveFromCompare={handleRemoveCompare}
              onClearCompare={() => {
                setCompareWarning(null);
                setCompareIds([]);
              }}
              onResetDefaultCompare={() => {
                setCompareWarning(null);
                setCompareIds(DEFAULT_COMPARE_IDS);
              }}
              onOpenDetail={(cam) => setDetailCamera(cam)}
              onBrowseCameras={() => navigateToPage('camera')}
            />
          )}

          {activePage === 'guide' && <GuideSection />}
        </main>

        <Footer activePage={activePage} onNavigatePage={navigateToPage} totalCount={CAMERAS.length} />
      </div>

      <CameraDetailModal
        camera={detailCamera}
        onClose={() => setDetailCamera(null)}
        isInCompare={detailCamera ? compareIds.includes(detailCamera.id) : false}
        onToggleCompare={handleToggleCompare}
      />
    </div>
  );
}
