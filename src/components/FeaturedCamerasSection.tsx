import { BRANDS, type Brand, type CameraModel } from '../data/cameras';
import { CameraVisual } from './CameraVisual';
import { PixelCameraIcon, PixelStarIcon } from './PixelIcons';

interface FeaturedCamerasSectionProps {
  featuredCameras: CameraModel[];
  totalCount: number;
  onOpenDetail: (camera: CameraModel) => void;
  onBrowseAllCameras: () => void;
  onSelectBrand: (brand: Brand) => void;
  compareIds: string[];
  onToggleCompare: (cameraId: string) => void;
}

export function FeaturedCamerasSection({
  featuredCameras,
  totalCount,
  onOpenDetail,
  onBrowseAllCameras,
  onSelectBrand,
  compareIds,
  onToggleCompare,
}: FeaturedCamerasSectionProps) {
  return (
    <section className="bg-white border-b-2 border-win-border px-3.5 sm:px-6 py-6 sm:py-8">
      <div
        className="px-3.5 sm:px-4 py-2.5 border border-win-border border-b-2 border-b-sky-bar flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F1F4F8 100%)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <PixelCameraIcon className="w-5 h-5 shrink-0" />
          <h2 className="text-base sm:text-lg font-bold text-navy-ink">
            브랜드별 대표 추천 기종 {featuredCameras.length}선{' '}
            <span className="font-pixel text-xs text-sky-deep font-normal ml-1 inline-block">
              [FEATURED 12 BRANDS]
            </span>
          </h2>
        </div>

        <button
          type="button"
          onClick={onBrowseAllCameras}
          className="retro-btn-primary min-h-[44px] md:min-h-0 px-3.5 py-2 md:py-1.5 text-sm md:text-xs font-bold whitespace-nowrap cursor-pointer self-stretch sm:self-auto"
        >
          전체 {totalCount}종 아카이브 보기 ▸
        </button>
      </div>

      <div className="mt-3 px-3.5 py-2.5 md:py-2 bg-[#F8FAFC] border border-win-border flex flex-wrap items-center justify-between gap-2 text-sm md:text-xs">
        <p className="text-navy-ink flex items-start sm:items-center gap-1.5 leading-relaxed">
          <PixelStarIcon className="w-3.5 h-3.5 shrink-0 mt-1 sm:mt-0" />
          <span>
            메인 화면에서는 <strong>{BRANDS.length}개 브랜드</strong>의 대표 추천 기종{' '}
            <strong>{featuredCameras.length}종</strong>만 선별해 소개합니다. 전체{' '}
            <strong>{totalCount}종</strong>과 상세 조건 필터는 [CAMERA] 페이지에서 이용할 수
            있습니다.
          </span>
        </p>
      </div>

      {/* Responsive Grid: <360px 1 col, 360-767px 2 cols, Tablet 3 cols, PC 4 cols */}
      <div className="mt-4 responsive-camera-grid">
        {featuredCameras.map((cam) => {
          const isInCompare = compareIds.includes(cam.id);
          return (
            <article
              key={cam.id}
              className="bg-white border-2 border-win-border flex flex-col justify-between min-w-0"
            >
              <div className="min-w-0">
                <div className="px-2 sm:px-2.5 py-1.5 bg-sky-light border-b border-win-border flex flex-wrap items-center justify-between text-xs md:text-[11px] gap-1">
                  <button
                    type="button"
                    onClick={() => onSelectBrand(cam.brand)}
                    className="font-pixel text-sky-deep font-bold hover:underline cursor-pointer text-left"
                    title={`${cam.brand} 전체 기종 보기`}
                  >
                    {cam.brand}
                  </button>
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

                  <h3 className="mt-2 text-sm font-bold leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenDetail(cam)}
                      className="retro-link text-left cursor-pointer break-words md:line-clamp-1"
                      title={cam.name}
                    >
                      {cam.name}
                    </button>
                  </h3>

                  <p className="mt-1 text-xs md:text-[11px] text-sky-deep font-bold break-words">
                    {cam.colorToneLabel}
                  </p>
                  <p className="mt-0.5 text-xs md:text-[11px] text-muted break-words">
                    {cam.sensorCategory} · {cam.opticalZoom}
                  </p>
                </div>
              </div>

              <div className="px-2 sm:px-2.5 py-2 bg-sky-light/55 border-t border-win-border space-y-1.5">
                <div className="flex flex-wrap items-center justify-between text-xs md:text-[11px] gap-1">
                  <span className="text-muted">시세:</span>
                  <span className="font-bold text-navy-ink break-words">
                    {cam.usedPriceLabel}
                  </span>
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

      <div className="mt-5 p-3.5 bg-sky-light border border-win-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-sm md:text-xs">
        <p className="text-navy-ink leading-relaxed">
          12개 브랜드의 <strong>{totalCount}종</strong> 전체 아카이브에서 출시 연도·외관 색상·센서·초소형·독특한
          디자인 조건으로 원하는 카메라를 찾아보세요.
        </p>
        <button
          type="button"
          onClick={onBrowseAllCameras}
          className="retro-btn-primary min-h-[44px] md:min-h-0 px-4 py-2.5 md:py-2 text-sm md:text-xs font-bold whitespace-nowrap cursor-pointer"
        >
          전체 {totalCount}종 카메라 보러가기 ▸
        </button>
      </div>
    </section>
  );
}
