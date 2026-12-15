import { useState } from 'react';
import { BRANDS, type Brand } from '../data/cameras';
import { PixelCameraIcon, PixelStarIcon, PixelSparkleIcon } from './PixelIcons';

interface HeroSectionProps {
  onBrowseCameras: () => void;
  onGoToGuide: () => void;
  onSelectBrandShortcut: (brand: Brand) => void;
}

export function HeroSection({
  onBrowseCameras,
  onGoToGuide,
  onSelectBrandShortcut,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="page-home" className="bg-white border-b-2 border-win-border px-3.5 sm:px-6 py-5 sm:py-9">
      {/* Centered 2000s Personal Homepage Welcome Box */}
      <div className="max-w-[780px] mx-auto text-center">
        <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 bg-sky-light border border-win-border mb-3 sm:mb-4">
          <PixelStarIcon className="w-3.5 h-3.5 animate-twinkle hidden sm:inline-block shrink-0" />
          <span className="font-pixel text-[10px] sm:text-xs text-sky-deep">
            VINTAGE DIGITAL CAMERA ARCHIVE
          </span>
          <PixelStarIcon className="w-3.5 h-3.5 animate-twinkle-delay hidden sm:inline-block shrink-0" />
        </div>

        <h1 className="text-xl sm:text-3xl font-bold text-navy-ink tracking-tight leading-snug">
          오래된 카메라로 기록하는 새로운 순간
        </h1>

        <p className="mt-2.5 text-[15px] text-ink leading-relaxed">
          당신의 일상을 특별하게 담아줄 빈티지 디지털카메라를 만나보세요.
          <br className="hidden sm:inline" /> 브랜드별 CCD 색감과 실제 출시 사양을
          살펴보고, 나에게 맞는 카메라를 쉽게 찾을 수 있습니다.
        </p>

        {/* Centered Vintage Camera Photo Album Frame */}
        <div className="mt-4 sm:mt-6 w-full max-w-[540px] mx-auto bg-[#F8FAFC] border-2 border-win-border p-2 sm:p-2.5">
          <div className="bg-white border border-sky-bar p-1 sm:p-1.5">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-white border border-win-border">
              {!heroImgFailed ? (
                <img
                  src={`${import.meta.env.BASE_URL}src/assets/images/hero_digicam_collection_1797342966487.jpg`}
                  alt="순백색 배경 위에 실버·화이트·연한 하늘색·연분홍 색상의 2000년대 빈티지 디지털카메라 5대와 작은 픽셀 별·반짝이 장식이 나란히 배치된 이미지"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-contain bg-white"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-sky-light">
                  <PixelCameraIcon className="w-10 h-10 mb-2" />
                  <p className="font-pixel text-sm text-navy-ink">DIGI ARCHIVE</p>
                </div>
              )}
              <span
                className="date-stamp pointer-events-none absolute bottom-2 right-2.5 text-base leading-none bg-black/75 px-1.5 py-0.5"
                aria-label="빈티지 날짜 스탬프 예시 2004년 6월 15일"
              >
                &apos;04 06 15
              </span>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-navy-ink">
            <span className="inline-flex items-center gap-1.5">
              <PixelSparkleIcon className="w-3 h-3 shrink-0" />
              <span>오늘의 추천 아카이브 이미지</span>
            </span>
            <span className="text-xs sm:text-[11px] font-bold text-muted">
              AI 생성 이미지
            </span>
          </div>
        </div>

        {/* Main 3D Beveled CTA Buttons (>= 44px touch targets on mobile) */}
        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onBrowseCameras}
            className="retro-btn-primary min-h-[44px] sm:min-h-0 px-5 py-2.5 sm:py-2 text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            카메라 둘러보기 ▸
          </button>
          <button
            type="button"
            onClick={onGoToGuide}
            className="retro-btn min-h-[44px] sm:min-h-0 px-4 py-2.5 sm:py-2 text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            입문자 가이드 보기
          </button>
        </div>

        <hr className="retro-hr my-5 sm:my-7" />

        {/* Small 2000s Brand Shortcut Banner Buttons */}
        <div>
          <p className="text-sm sm:text-xs font-bold text-navy-ink mb-2.5 sm:mb-3 flex items-center justify-center gap-1.5">
            <PixelCameraIcon className="w-4 h-4 shrink-0" />
            <span>브랜드별 카메라 목록 바로가기</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {BRANDS.map((brand) => (
              <button
                key={brand}
                type="button"
                onClick={() => onSelectBrandShortcut(brand)}
                className="retro-btn min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 inline-flex items-center gap-1.5 text-xs font-pixel text-navy-ink cursor-pointer whitespace-nowrap"
              >
                <PixelStarIcon className="w-3 h-3 shrink-0 hidden sm:inline-block" />
                <span>{brand}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
