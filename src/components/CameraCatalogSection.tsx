import { useState, useEffect } from 'react';
import {
  BRANDS,
  BRAND_SERIES_GUIDE,
  BODY_COLORS,
  COLOR_TONES,
  PRICE_TIERS,
  PURPOSES,
  YEAR_RANGES,
  type BodyColorId,
  type Brand,
  type CameraModel,
  type ColorToneId,
  type PriceTierId,
  type PurposeId,
  type YearRangeId,
} from '../data/cameras';
import { CameraVisual } from './CameraVisual';
import { PixelCameraIcon, PixelStarIcon } from './PixelIcons';

export type SortOption =
  | 'default'
  | 'year-desc'
  | 'year-asc'
  | 'price-asc'
  | 'price-desc'
  | 'mp-desc'
  | 'mp-asc';

export type SensorFilter = 'all' | 'CCD' | 'CMOS';

interface CameraCatalogSectionProps {
  cameras: CameraModel[];
  totalCount: number;
  brandCounts: Record<Brand, number>;
  selectedBrand: Brand | 'all';
  onBrandChange: (brand: Brand | 'all') => void;
  selectedYearRange: YearRangeId;
  onYearRangeChange: (range: YearRangeId) => void;
  selectedColorTone: ColorToneId | 'all';
  onColorToneChange: (tone: ColorToneId | 'all') => void;
  selectedPriceTier: PriceTierId | 'all';
  onPriceTierChange: (price: PriceTierId | 'all') => void;
  selectedSensor: SensorFilter;
  onSensorChange: (sensor: SensorFilter) => void;
  selectedBodyColor: BodyColorId | 'all';
  onBodyColorChange: (color: BodyColorId | 'all') => void;
  selectedPurpose: PurposeId | 'all';
  onPurposeChange: (purpose: PurposeId | 'all') => void;
  onlyUltraSlim: boolean;
  onToggleUltraSlim: () => void;
  onlyUniqueDesign: boolean;
  onToggleUniqueDesign: () => void;
  onlyBeginnerPick: boolean;
  onToggleBeginnerPick: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onResetFilters: () => void;
  onOpenDetail: (camera: CameraModel) => void;
  compareIds: string[];
  onToggleCompare: (cameraId: string) => void;
  compareWarning: string | null;
}

function getVisiblePageNumbers(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 2);
  const end = Math.min(total - 1, current + 2);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function CameraCatalogSection({
  cameras,
  totalCount,
  brandCounts,
  selectedBrand,
  onBrandChange,
  selectedYearRange,
  onYearRangeChange,
  selectedColorTone,
  onColorToneChange,
  selectedPriceTier,
  onPriceTierChange,
  selectedSensor,
  onSensorChange,
  selectedBodyColor,
  onBodyColorChange,
  selectedPurpose,
  onPurposeChange,
  onlyUltraSlim,
  onToggleUltraSlim,
  onlyUniqueDesign,
  onToggleUniqueDesign,
  onlyBeginnerPick,
  onToggleBeginnerPick,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
  onOpenDetail,
  compareIds,
  onToggleCompare,
  compareWarning,
}: CameraCatalogSectionProps) {
  const [viewMode, setViewMode] = useState<'album' | 'list'>('album');
  const [itemsPerPage, setItemsPerPage] = useState<12 | 24>(12);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeFilterCount =
    (selectedBrand !== 'all' ? 1 : 0) +
    (selectedYearRange !== 'all' ? 1 : 0) +
    (selectedColorTone !== 'all' ? 1 : 0) +
    (selectedPriceTier !== 'all' ? 1 : 0) +
    (selectedSensor !== 'all' ? 1 : 0) +
    (selectedBodyColor !== 'all' ? 1 : 0) +
    (selectedPurpose !== 'all' ? 1 : 0) +
    (onlyUltraSlim ? 1 : 0) +
    (onlyUniqueDesign ? 1 : 0) +
    (onlyBeginnerPick ? 1 : 0);

  const hasActiveFilters =
    activeFilterCount > 0 || sortBy !== 'default' || searchQuery.trim() !== '';

  useEffect(() => {
    setCurrentPage(1);
  }, [
    itemsPerPage,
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
    searchQuery,
  ]);

  const totalPages = Math.max(1, Math.ceil(cameras.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const visibleCameras = cameras.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  );
  const pageNumbers = getVisiblePageNumbers(safePage, totalPages);

  const handlePageChange = (page: number) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(next);
    const el = document.getElementById('camera-grid-top');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="page-camera" className="bg-white border-b-2 border-win-border px-3.5 sm:px-6 py-5 sm:py-8">
      {/* Classic Section Title Strip */}
      <div
        className="px-3.5 sm:px-4 py-2.5 border border-win-border border-b-2 border-b-sky-bar flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F1F4F8 100%)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <PixelCameraIcon className="w-5 h-5 shrink-0" />
          <h1 className="text-base sm:text-lg font-bold text-navy-ink">
            전체 카메라 아카이브{' '}
            <span className="font-pixel text-xs text-sky-deep font-normal ml-1 inline-block">
              [CAMERA ARCHIVE · {totalCount} MODELS / 12 BRANDS]
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm md:text-xs">
          <div className="grid grid-cols-2 sm:flex items-center gap-1.5 w-full sm:w-auto" role="group" aria-label="보기 방식 선택">
            <button
              type="button"
              onClick={() => setViewMode('album')}
              className={`min-h-[44px] md:min-h-0 px-3 md:px-2.5 py-2 md:py-1 text-sm md:text-xs font-bold cursor-pointer whitespace-nowrap ${
                viewMode === 'album' ? 'retro-btn-primary' : 'retro-btn'
              }`}
            >
              사진첩 보기
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`min-h-[44px] md:min-h-0 px-3 md:px-2.5 py-2 md:py-1 text-sm md:text-xs font-bold cursor-pointer whitespace-nowrap ${
                viewMode === 'list' ? 'retro-btn-primary' : 'retro-btn'
              }`}
            >
              목록 표 보기
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Quick Search, Sort & Collapsible Filter Trigger (< 768px) */}
      <div className="mt-3.5 md:hidden p-3 bg-sky-light border border-win-border space-y-2.5">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <label htmlFor="mobile-catalog-search" className="text-sm font-bold text-navy-ink whitespace-nowrap shrink-0">
              검색:
            </label>
            <input
              id="mobile-catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="모델명, 브랜드, 색감 입력"
              className="retro-inset h-11 px-3 text-sm text-ink placeholder:text-[#64748B] flex-1 min-w-0 focus:outline-none focus:bg-[#FFFFF0]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="retro-btn min-h-[44px] min-w-[44px] px-2.5 text-sm cursor-pointer shrink-0"
                aria-label="검색어 지우기"
              >
                지우기
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <label htmlFor="mobile-sort-cameras" className="text-sm font-bold text-navy-ink whitespace-nowrap shrink-0">
              정렬:
            </label>
            <select
              id="mobile-sort-cameras"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="retro-inset h-11 px-2.5 text-sm text-ink flex-1 min-w-0 cursor-pointer"
            >
              <option value="default">기본 (브랜드·대표 추천순)</option>
              <option value="year-desc">출시 연도순 (최신순)</option>
              <option value="year-asc">출시 연도순 (오래된순)</option>
              <option value="price-asc">가격순 (낮은 가격순)</option>
              <option value="price-desc">가격순 (높은 가격순)</option>
              <option value="mp-desc">화소순 (고화소순)</option>
              <option value="mp-asc">화소순 (저화소순)</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            aria-controls="catalog-multi-filters"
            className={`min-h-[44px] flex-1 px-3 py-2 text-sm font-bold flex items-center justify-between gap-2 cursor-pointer ${
              mobileFiltersOpen || activeFilterCount > 0 ? 'retro-btn-primary' : 'retro-btn'
            }`}
          >
            <span>
              브랜드 · 색감 · 상세 필터{' '}
              {activeFilterCount > 0 && `(${activeFilterCount}개 적용중)`}
            </span>
            <span aria-hidden="true">{mobileFiltersOpen ? '▲ 접기' : '▼ 펼치기'}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="retro-btn min-h-[44px] px-3 text-sm font-bold text-link-hover whitespace-nowrap shrink-0 cursor-pointer"
            >
              초기화
            </button>
          )}
        </div>
      </div>

      {/* Multi-Filter Box (Collapsible on Mobile, Always Visible on Tablet/PC >= 768px) */}
      <div
        id="catalog-multi-filters"
        className={`mt-3 md:mt-4 p-3 sm:p-4 bg-sky-light border border-win-border space-y-3 ${
          mobileFiltersOpen ? 'block' : 'hidden md:block'
        }`}
      >
        {/* 12 Brand Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="브랜드별 필터">
          <span className="text-sm md:text-xs font-bold text-navy-ink mr-1 w-full sm:w-auto">
            브랜드:
          </span>
          <button
            type="button"
            onClick={() => onBrandChange('all')}
            className={`min-h-[44px] md:min-h-0 px-3 md:px-2.5 py-2 md:py-1 text-sm md:text-xs font-bold cursor-pointer whitespace-nowrap ${
              selectedBrand === 'all' ? 'retro-btn-primary' : 'retro-btn'
            }`}
          >
            전체 ({totalCount})
          </button>
          {BRANDS.map((brand) => {
            const active = selectedBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                onClick={() => onBrandChange(brand)}
                className={`min-h-[44px] md:min-h-0 px-3 md:px-2.5 py-2 md:py-1 text-sm md:text-xs cursor-pointer whitespace-nowrap ${
                  active ? 'retro-btn-primary font-bold' : 'retro-btn'
                }`}
              >
                <span className="font-pixel">{brand}</span>{' '}
                <span className="text-xs md:text-[11px] opacity-85">({brandCounts[brand]})</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={onResetFilters}
            disabled={!hasActiveFilters}
            className="retro-btn min-h-[44px] md:min-h-0 px-3 py-2 md:py-1 text-sm md:text-xs font-bold text-link-hover ml-auto cursor-pointer whitespace-nowrap disabled:opacity-45 disabled:cursor-default"
          >
            [모든 필터 초기화]
          </button>
        </div>

        {/* Selected Brand Series Guide Bar */}
        <div className="px-3 py-2 md:px-2.5 md:py-1.5 bg-white border border-win-border text-xs md:text-[11px] text-ink flex flex-wrap items-center justify-between gap-2 leading-relaxed">
          {selectedBrand === 'all' ? (
            <span>
              <strong className="text-navy-ink">12개 브랜드 수록 시리즈:</strong>{' '}
              Canon · Nikon · Sony · Casio · Fujifilm · Olympus · Panasonic · Kodak · Samsung ·
              Ricoh · Pentax · Sanyo (국가별 동일 기종은 중복 없이 상세 정보에 병기)
            </span>
          ) : (
            <span>
              <strong className="text-navy-ink">{selectedBrand} 대표 시리즈:</strong>{' '}
              {BRAND_SERIES_GUIDE[selectedBrand]} · 총 {brandCounts[selectedBrand]}기종 수록
              (국가별·색상 차이 동일 기종은 중복 없이 상세 정보에 병기)
            </span>
          )}
        </div>

        {/* Simultaneous Dropdown Filters (Year, Color Tone, Sensor, Body Color, Price, Purpose, Sort) */}
        <div className="pt-2 border-t border-dashed border-win-border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="flex items-center gap-2">
            <label htmlFor="filter-year" className="text-sm md:text-xs font-bold text-navy-ink whitespace-nowrap w-20 md:w-16 shrink-0">
              출시 연도:
            </label>
            <select
              id="filter-year"
              value={selectedYearRange}
              onChange={(e) => onYearRangeChange(e.target.value as YearRangeId)}
              className="retro-inset flex-1 h-11 md:h-8 px-2.5 md:px-2 text-sm md:text-xs text-ink cursor-pointer min-w-0"
            >
              {YEAR_RANGES.map((yr) => (
                <option key={yr.id} value={yr.id}>
                  {yr.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="filter-tone" className="text-sm md:text-xs font-bold text-navy-ink whitespace-nowrap w-20 md:w-16 shrink-0">
              사진 색감:
            </label>
            <select
              id="filter-tone"
              value={selectedColorTone}
              onChange={(e) => onColorToneChange(e.target.value as ColorToneId | 'all')}
              className="retro-inset flex-1 h-11 md:h-8 px-2.5 md:px-2 text-sm md:text-xs text-ink cursor-pointer min-w-0"
            >
              <option value="all">전체 색감</option>
              {COLOR_TONES.map((tone) => (
                <option key={tone.id} value={tone.id}>
                  {tone.title}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="filter-sensor" className="text-sm md:text-xs font-bold text-navy-ink whitespace-nowrap w-20 md:w-16 shrink-0">
              센서 종류:
            </label>
            <select
              id="filter-sensor"
              value={selectedSensor}
              onChange={(e) => onSensorChange(e.target.value as SensorFilter)}
              className="retro-inset flex-1 h-11 md:h-8 px-2.5 md:px-2 text-sm md:text-xs text-ink cursor-pointer min-w-0"
            >
              <option value="all">전체 (CCD / CMOS)</option>
              <option value="CCD">CCD 센서만</option>
              <option value="CMOS">CMOS 센서만</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="filter-body-color" className="text-sm md:text-xs font-bold text-navy-ink whitespace-nowrap w-20 md:w-16 shrink-0">
              외관 색상:
            </label>
            <select
              id="filter-body-color"
              value={selectedBodyColor}
              onChange={(e) => onBodyColorChange(e.target.value as BodyColorId | 'all')}
              className="retro-inset flex-1 h-11 md:h-8 px-2.5 md:px-2 text-sm md:text-xs text-ink cursor-pointer min-w-0"
            >
              <option value="all">전체 외관 색상</option>
              {BODY_COLORS.map((bc) => (
                <option key={bc.id} value={bc.id}>
                  {bc.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="filter-price" className="text-sm md:text-xs font-bold text-navy-ink whitespace-nowrap w-20 md:w-16 shrink-0">
              예상 시세:
            </label>
            <select
              id="filter-price"
              value={selectedPriceTier}
              onChange={(e) => onPriceTierChange(e.target.value as PriceTierId | 'all')}
              className="retro-inset flex-1 h-11 md:h-8 px-2.5 md:px-2 text-sm md:text-xs text-ink cursor-pointer min-w-0"
            >
              {PRICE_TIERS.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="filter-purpose" className="text-sm md:text-xs font-bold text-navy-ink whitespace-nowrap w-20 md:w-16 shrink-0">
              촬영 목적:
            </label>
            <select
              id="filter-purpose"
              value={selectedPurpose}
              onChange={(e) => onPurposeChange(e.target.value as PurposeId | 'all')}
              className="retro-inset flex-1 h-11 md:h-8 px-2.5 md:px-2 text-sm md:text-xs text-ink cursor-pointer min-w-0"
            >
              <option value="all">전체 촬영 목적</option>
              {PURPOSES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden md:flex items-center gap-1.5 sm:col-span-2">
            <label htmlFor="sort-cameras" className="text-xs font-bold text-navy-ink whitespace-nowrap w-16">
              정렬 기준:
            </label>
            <select
              id="sort-cameras"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="retro-inset flex-1 h-8 px-2 text-xs text-ink cursor-pointer min-w-0"
            >
              <option value="default">기본 (브랜드·대표 추천순)</option>
              <option value="year-desc">출시 연도순 (최신순)</option>
              <option value="year-asc">출시 연도순 (오래된순)</option>
              <option value="price-asc">가격순 (낮은 가격순)</option>
              <option value="price-desc">가격순 (높은 가격순)</option>
              <option value="mp-desc">화소순 (고화소순)</option>
              <option value="mp-asc">화소순 (저화소순)</option>
            </select>
          </div>
        </div>

        {/* Simultaneous Trait Toggles: 초소형/슬림형, 독특한 디자인, 입문자 추천 */}
        <div className="pt-2 border-t border-dashed border-win-border flex flex-wrap items-center justify-between gap-2 text-sm md:text-xs">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full md:w-auto">
            <span className="font-bold text-navy-ink w-full md:w-auto">특징 선택(중복 가능):</span>
            <label className="inline-flex items-center gap-2 min-h-[44px] md:min-h-0 px-3 py-2 md:px-2.5 md:py-1 bg-white border border-win-border cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyUltraSlim}
                onChange={onToggleUltraSlim}
                className="w-4 h-4 md:w-3.5 md:h-3.5 accent-[#245BA8] cursor-pointer"
              />
              <span className={onlyUltraSlim ? 'font-bold text-sky-deep' : 'text-ink'}>
                초소형 및 슬림형
              </span>
            </label>

            <label className="inline-flex items-center gap-2 min-h-[44px] md:min-h-0 px-3 py-2 md:px-2.5 md:py-1 bg-white border border-win-border cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyUniqueDesign}
                onChange={onToggleUniqueDesign}
                className="w-4 h-4 md:w-3.5 md:h-3.5 accent-[#245BA8] cursor-pointer"
              />
              <span className={onlyUniqueDesign ? 'font-bold text-sky-deep' : 'text-ink'}>
                독특한 디자인 (회전·방수·레트로)
              </span>
            </label>

            <label className="inline-flex items-center gap-2 min-h-[44px] md:min-h-0 px-3 py-2 md:px-2.5 md:py-1 bg-white border border-win-border cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyBeginnerPick}
                onChange={onToggleBeginnerPick}
                className="w-4 h-4 md:w-3.5 md:h-3.5 accent-[#245BA8] cursor-pointer"
              />
              <span className={onlyBeginnerPick ? 'font-bold text-sky-deep' : 'text-ink'}>
                입문자 추천
              </span>
            </label>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="retro-link min-h-[44px] md:min-h-0 inline-flex items-center text-sm md:text-xs font-bold cursor-pointer"
            >
              선택 조건 모두 해제 ↺
            </button>
          )}
        </div>
      </div>

      {/* Results Count, Current Page Number, and 12 / 24 Page Size Toggle */}
      <div
        id="camera-grid-top"
        className="mt-3 px-3.5 py-2.5 bg-[#F8FAFC] border border-win-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-sm md:text-xs"
      >
        <div className="flex flex-wrap items-center gap-2 text-navy-ink">
          <PixelStarIcon className="w-3.5 h-3.5 shrink-0" />
          <span>
            전체 검색 결과: <strong className="text-link-blue">{cameras.length}종</strong>
            {' '}(총 {totalCount}종 중)
          </span>
          <span className="text-win-border" aria-hidden="true">|</span>
          <span>
            현재 페이지: <strong>{safePage} / {totalPages} 페이지</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 self-stretch sm:self-auto" role="group" aria-label="페이지당 표시 개수">
          <span className="text-muted mr-1">표시:</span>
          <button
            type="button"
            onClick={() => setItemsPerPage(12)}
            className={`min-h-[44px] md:min-h-0 px-3 md:px-2.5 py-2 md:py-1 text-sm md:text-xs font-bold cursor-pointer whitespace-nowrap ${
              itemsPerPage === 12 ? 'retro-btn-primary' : 'retro-btn'
            }`}
          >
            12개씩 보기
          </button>
          <button
            type="button"
            onClick={() => setItemsPerPage(24)}
            className={`min-h-[44px] md:min-h-0 px-3 md:px-2.5 py-2 md:py-1 text-sm md:text-xs font-bold cursor-pointer whitespace-nowrap ${
              itemsPerPage === 24 ? 'retro-btn-primary' : 'retro-btn'
            }`}
          >
            24개씩 보기
          </button>
        </div>
      </div>

      {/* Active search & compare warnings */}
      {searchQuery.trim() && (
        <p className="mt-3 text-sm md:text-xs text-navy-ink bg-sky-light/60 border border-win-border px-3 py-2 md:py-1.5 flex flex-wrap items-center justify-between gap-2">
          <span className="break-words">
            검색어 <strong>&ldquo;{searchQuery}&rdquo;</strong> 포함 조건이 함께 적용되고 있습니다.
          </span>
          <button
            type="button"
            onClick={onResetFilters}
            className="retro-link min-h-[44px] md:min-h-0 inline-flex items-center text-sm md:text-xs cursor-pointer"
          >
            검색·필터 초기화
          </button>
        </p>
      )}

      {compareWarning && (
        <div
          role="status"
          className="mt-3 px-3 py-2.5 bg-[#FFF4D6] border border-[#D4A017] text-sm md:text-xs font-bold text-[#664500]"
        >
          ⚠ {compareWarning}
        </div>
      )}

      {/* Responsive Grid: <360px 1 col, 360-767px 2 cols, Tablet 3 cols, PC 4 cols OR Table List View */}
      {visibleCameras.length > 0 ? (
        viewMode === 'album' ? (
          <div className="mt-4 responsive-camera-grid">
            {visibleCameras.map((cam) => {
              const isInCompare = compareIds.includes(cam.id);
              const traits: string[] = [];
              if (cam.isUltraSlim) traits.push('초소형·슬림');
              if (cam.isUniqueDesign) traits.push('독특한 디자인');
              if (cam.isBeginnerPick) traits.push('입문자 추천');

              return (
                <article
                  key={cam.id}
                  className="bg-white border-2 border-win-border flex flex-col justify-between min-w-0"
                >
                  <div className="min-w-0">
                    <div className="px-2 sm:px-2.5 py-1.5 bg-sky-light border-b border-win-border flex flex-wrap items-center justify-between text-xs md:text-[11px] gap-1">
                      <span className="font-pixel text-sky-deep font-bold">
                        {cam.brand}
                      </span>
                      <span className="font-mono text-xs text-navy-ink shrink-0">
                        {cam.releaseYear} · {cam.megapixelsNum.toFixed(1)}MP
                      </span>
                    </div>

                    <div className="p-2 sm:p-2.5 pb-1.5 min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(cam)}
                        className="block w-full text-left cursor-pointer"
                        aria-label={`${cam.name} 상세 정보 보기`}
                      >
                        <CameraVisual camera={cam} className="aspect-[4/3] w-full" />
                      </button>

                      <h2 className="mt-2 text-sm md:text-[13px] font-bold leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(cam)}
                          className="retro-link text-left cursor-pointer break-words md:line-clamp-1"
                          title={cam.name}
                        >
                          {cam.name}
                        </button>
                      </h2>
                      <p className="mt-0.5 text-xs md:text-[11px] text-muted break-words md:truncate" title={cam.altName}>
                        {cam.altName}
                      </p>

                      {traits.length > 0 && (
                        <p className="mt-1 text-xs md:text-[10px] font-bold text-link-hover break-words md:truncate">
                          [{traits.join(' · ')}]
                        </p>
                      )}

                      <table className="mt-1.5 w-full border-collapse text-xs md:text-[11px] table-fixed">
                        <tbody className="divide-y divide-sky-mid/60">
                          <tr>
                            <th className="py-1 pr-1.5 text-left font-bold text-muted whitespace-nowrap w-16 md:w-14 align-top">
                              센서/줌
                            </th>
                            <td className="py-1 text-ink break-words md:truncate" title={`${cam.sensorCategory} · ${cam.opticalZoom}`}>
                              {cam.sensorCategory} · {cam.opticalZoom}
                            </td>
                          </tr>
                          <tr>
                            <th className="py-1 pr-1.5 text-left font-bold text-muted whitespace-nowrap align-top">
                              외관/색감
                            </th>
                            <td className="py-1 text-sky-deep font-bold break-words md:truncate" title={`${cam.bodyColorLabel} / ${cam.colorToneLabel}`}>
                              {cam.bodyColorLabel} · {cam.colorToneLabel.split(' ')[0]}
                            </td>
                          </tr>
                          <tr>
                            <th className="py-1 pr-1.5 text-left font-bold text-muted whitespace-nowrap align-top">
                              저장/전원
                            </th>
                            <td className="py-1 text-ink break-words md:truncate" title={`${cam.memoryCard} / ${cam.battery}`}>
                              {cam.memoryCard}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="px-2 sm:px-2.5 py-2 bg-sky-light/55 border-t border-win-border space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between text-xs md:text-[11px] gap-1">
                      <span className="text-muted">시세:</span>
                      <span className="font-bold text-navy-ink break-words">{cam.usedPriceLabel}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(cam)}
                        className="retro-btn min-h-[44px] md:min-h-0 md:h-7 px-1 text-xs md:text-[11px] font-bold whitespace-nowrap cursor-pointer"
                      >
                        상세정보
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(cam.id)}
                        className={`min-h-[44px] md:min-h-0 md:h-7 px-1 text-xs md:text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                          isInCompare ? 'retro-btn-primary' : 'retro-btn'
                        }`}
                      >
                        {isInCompare ? '✓ 비교중' : '+ 비교'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Classic 2000s Product Table List View (horizontally scrollable inside table box only) */
          <div className="mt-4 space-y-1.5">
            <p className="md:hidden text-xs font-bold text-sky-deep">
              ← 표 영역을 좌우로 밀어서 전체 사양을 확인하세요 →
            </p>
            <div className="w-full max-w-full border-2 border-win-border overflow-x-auto overscroll-x-contain bg-white">
              <table className="w-full min-w-[860px] border-collapse text-left text-sm md:text-xs">
                <thead>
                  <tr className="bg-[#EEF3F8] border-b-2 border-win-border text-navy-ink">
                    <th className="p-2.5 w-28 border-r border-win-border">사진</th>
                    <th className="p-2.5 border-r border-win-border">브랜드 / 기종명</th>
                    <th className="p-2.5 w-24 border-r border-win-border">출시/화소</th>
                    <th className="p-2.5 w-40 border-r border-win-border">센서 · 광학 줌</th>
                    <th className="p-2.5 w-36 border-r border-win-border">메모리 / 배터리</th>
                    <th className="p-2.5 border-r border-win-border">외관 · 색감 · 장단점</th>
                    <th className="p-2.5 w-28 border-r border-win-border">예상 중고가</th>
                    <th className="p-2.5 w-24 text-center">선택</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-win-border">
                  {visibleCameras.map((cam, index) => {
                    const isInCompare = compareIds.includes(cam.id);
                    return (
                      <tr
                        key={cam.id}
                        className={index % 2 === 1 ? 'bg-sky-light/40' : 'bg-white'}
                      >
                        <td className="p-2 border-r border-win-border align-middle">
                          <button
                            type="button"
                            onClick={() => onOpenDetail(cam)}
                            className="block w-24 cursor-pointer"
                          >
                            <CameraVisual
                              camera={cam}
                              className="aspect-[4/3] w-full"
                              showDateStamp={false}
                            />
                          </button>
                        </td>
                        <td className="p-2.5 border-r border-win-border align-top">
                          <p className="font-pixel text-[11px] text-sky-deep">
                            {cam.brand} · {cam.series}
                          </p>
                          <button
                            type="button"
                            onClick={() => onOpenDetail(cam)}
                            className="retro-link font-bold text-sm text-left mt-0.5 cursor-pointer"
                          >
                            {cam.name}
                          </button>
                          <p className="mt-0.5 text-xs md:text-[11px] text-muted">{cam.altName}</p>
                        </td>
                        <td className="p-2.5 border-r border-win-border align-top font-mono text-sm text-navy-ink">
                          <p>{cam.releaseYear}년</p>
                          <p>{cam.megapixelsNum.toFixed(1)}MP</p>
                        </td>
                        <td className="p-2.5 border-r border-win-border align-top text-ink">
                          <p className="font-bold">[{cam.sensorCategory}] {cam.sensorType}</p>
                          <p className="text-muted mt-0.5">{cam.sensorSize}</p>
                          <p className="mt-1 text-navy-ink">{cam.opticalZoom}</p>
                        </td>
                        <td className="p-2.5 border-r border-win-border align-top text-ink">
                          <p>{cam.memoryCard}</p>
                          <p className="text-muted mt-0.5">{cam.battery}</p>
                        </td>
                        <td className="p-2.5 border-r border-win-border align-top text-ink leading-relaxed">
                          <p className="font-bold text-sky-deep mb-1">
                            {cam.bodyColorLabel} · [{cam.colorToneLabel}]
                          </p>
                          <p className="text-xs md:text-[11px]">
                            <strong className="text-navy-ink">+</strong> {cam.pros[0]}
                          </p>
                          <p className="text-xs md:text-[11px] text-muted">
                            <strong>-</strong> {cam.cons[0]}
                          </p>
                        </td>
                        <td className="p-2.5 border-r border-win-border align-top font-bold text-navy-ink">
                          {cam.usedPriceLabel}
                        </td>
                        <td className="p-2.5 align-middle text-center space-y-1.5">
                          <button
                            type="button"
                            onClick={() => onOpenDetail(cam)}
                            className="retro-btn min-h-[44px] md:min-h-0 w-full py-1 px-2 text-xs md:text-[11px] font-bold cursor-pointer block"
                          >
                            상세보기
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleCompare(cam.id)}
                            className={`min-h-[44px] md:min-h-0 w-full py-1 px-2 text-xs md:text-[11px] font-bold cursor-pointer block ${
                              isInCompare ? 'retro-btn-primary' : 'retro-btn'
                            }`}
                          >
                            {isInCompare ? '비교해제' : '비교담기'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        <div className="mt-6 py-10 sm:py-12 px-4 text-center bg-sky-light border border-win-border">
          <PixelStarIcon className="w-5 h-5 mx-auto mb-2" />
          <p className="text-base sm:text-sm font-bold text-navy-ink">
            선택하신 조건에 모두 일치하는 카메라가 없습니다.
          </p>
          <p className="mt-1.5 text-sm md:text-xs text-muted">
            일부 필터를 해제하거나 [모든 필터 초기화] 버튼을 눌러 전체 {totalCount}종을 확인해 보세요.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="retro-btn-primary min-h-[44px] md:min-h-0 mt-4 px-5 py-2 md:py-1.5 text-sm md:text-xs font-bold cursor-pointer"
          >
            모든 필터 초기화
          </button>
        </div>
      )}

      {/* Classic 2000s Page Number Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="카메라 목록 페이지 이동"
          className="mt-5 p-2.5 bg-[#F8FAFC] border border-win-border flex flex-wrap items-center justify-center gap-1.5 text-sm md:text-xs"
        >
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => handlePageChange(1)}
            className="retro-btn min-h-[44px] md:min-h-0 px-2.5 py-1.5 md:py-1 disabled:opacity-45 cursor-pointer disabled:cursor-default"
          >
            [처음]
          </button>
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => handlePageChange(safePage - 1)}
            className="retro-btn min-h-[44px] md:min-h-0 px-2.5 py-1.5 md:py-1 disabled:opacity-45 cursor-pointer disabled:cursor-default"
          >
            ◀ 이전
          </button>

          {pageNumbers.map((item, idx) =>
            item === 'ellipsis' ? (
              <span key={`e-${idx}`} className="px-1.5 text-muted select-none">
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => handlePageChange(item)}
                aria-current={safePage === item ? 'page' : undefined}
                className={`min-h-[44px] min-w-[44px] md:min-h-0 md:min-w-8 px-2.5 py-1 font-mono text-sm cursor-pointer ${
                  safePage === item ? 'retro-btn-primary font-bold' : 'retro-btn'
                }`}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => handlePageChange(safePage + 1)}
            className="retro-btn min-h-[44px] md:min-h-0 px-2.5 py-1.5 md:py-1 disabled:opacity-45 cursor-pointer disabled:cursor-default"
          >
            다음 ▶
          </button>
          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => handlePageChange(totalPages)}
            className="retro-btn min-h-[44px] md:min-h-0 px-2.5 py-1.5 md:py-1 disabled:opacity-45 cursor-pointer disabled:cursor-default"
          >
            [끝]
          </button>
        </nav>
      )}

      <div className="mt-4 space-y-1.5 text-sm md:text-xs text-muted leading-relaxed">
        <p>
          ※ 안내된 색감은 대표적 성향이며, 실제 결과물은 촬영 환경·광원·화이트밸런스 설정에 따라
          다르게 표현될 수 있습니다.
        </p>
        <p>
          ※ 예상 중고 가격대나 무게 등 확인이 완료되지 않은 항목은 &lsquo;정보 확인 필요&rsquo;로
          표기하였습니다.
        </p>
      </div>
    </section>
  );
}
