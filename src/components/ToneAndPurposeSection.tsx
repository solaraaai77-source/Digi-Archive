import { useState } from 'react';
import {
  COLOR_TONES,
  PURPOSES,
  CAMERAS,
  type ColorToneId,
  type PurposeId,
  type CameraModel,
} from '../data/cameras';
import { CameraVisual } from './CameraVisual';
import { PixelStarIcon, PixelSparkleIcon, PixelFolderIcon } from './PixelIcons';
import toneWarmSoftImg from '../assets/images/tone_warm_soft_v2_1797345473421.jpg';
import toneVividCrispImg from '../assets/images/tone_vivid_crisp_v2_1797345473711.jpg';
import toneCoolFreshImg from '../assets/images/tone_cool_fresh_v2_1797345475361.jpg';
import toneFilmNaturalImg from '../assets/images/tone_film_natural_v2_1797345474616.jpg';

const TONE_SAMPLE_IMAGES: Record<ColorToneId, { src: string; alt: string }> = {
  'warm-soft': {
    src: toneWarmSoftImg,
    alt: '사람 없이 딸기 케이크와 연분홍색 꽃이 놓인 테이블에 따뜻한 크림빛과 부드러운 자연광이 담긴 색감 예시 이미지',
  },
  'vivid-crisp': {
    src: toneVividCrispImg,
    alt: '사람 없이 햇살 아래 초록색 잔디밭에 세워진 빨간색 빈티지 자전거의 높은 채도와 뚜렷한 명암 대비가 담긴 색감 예시 이미지',
  },
  'cool-fresh': {
    src: toneCoolFreshImg,
    alt: '사람 없이 고요한 일본 주택가 골목길 전체에 차가운 푸른빛과 청록빛 화이트밸런스가 담긴 색감 예시 이미지',
  },
  'film-natural': {
    src: toneFilmNaturalImg,
    alt: '사람 없이 어두운 일본의 오래된 밤거리에 빛바랜 색감과 거친 필름 입자감이 담긴 색감 예시 이미지',
  },
};

interface ToneAndPurposeSectionProps {
  activeColorTone: ColorToneId | 'all';
  onSelectColorTone: (toneId: ColorToneId) => void;
  onSelectPurpose: (purposeId: PurposeId) => void;
  onOpenDetail: (camera: CameraModel) => void;
}

export function ToneAndPurposeSection({
  activeColorTone,
  onSelectColorTone,
  onSelectPurpose,
  onOpenDetail,
}: ToneAndPurposeSectionProps) {
  const [selectedPurposeTab, setSelectedPurposeTab] = useState<PurposeId>('portrait');
  const [failedTones, setFailedTones] = useState<Partial<Record<ColorToneId, boolean>>>({});

  const activePurposeInfo = PURPOSES.find((p) => p.id === selectedPurposeTab)!;
  const purposeRecommendedCameras = CAMERAS.filter((cam) =>
    cam.purposes.includes(selectedPurposeTab)
  ).slice(0, 3);

  return (
    <section className="bg-white border-b-2 border-win-border px-3.5 sm:px-6 py-6 sm:py-8 space-y-7 sm:space-y-10">
      {/* Part 1: 색감별 카메라 추천 */}
      <div className="border border-win-border bg-white">
        <div
          className="px-3.5 sm:px-4 py-2.5 border-b-2 border-sky-mid flex flex-wrap items-center justify-between gap-2"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F1F4F8 100%)',
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <PixelStarIcon className="w-4 h-4 shrink-0" />
            <h2 className="text-base font-bold text-navy-ink">
              색감별 카메라 추천{' '}
              <span className="font-pixel text-xs text-sky-deep font-normal ml-1 inline-block">
                [COLOR TONE GALLERY]
              </span>
            </h2>
          </div>
          <span className="text-sm md:text-xs text-navy-ink">
            원하는 색감을 선택하면 해당 기종을 모아볼 수 있습니다.
          </span>
        </div>

        <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {COLOR_TONES.map((tone) => {
            const isSelected = activeColorTone === tone.id;
            const sampleMedia = TONE_SAMPLE_IMAGES[tone.id];
            const hasImgError = Boolean(failedTones[tone.id]);
            return (
              <div
                key={tone.id}
                className={`flex flex-col justify-between bg-white border p-3 sm:p-2.5 ${
                  isSelected
                    ? 'border-2 border-link-blue bg-[#F5FAFF]'
                    : 'border-win-border'
                }`}
              >
                <div>
                  {/* Sample image inside classic photo border */}
                  <div className="border border-win-border p-1 bg-sky-light">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-white border border-sky-mid">
                      {!hasImgError ? (
                        <img
                          src={sampleMedia.src}
                          alt={sampleMedia.alt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedTones((prev) => ({ ...prev, [tone.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div
                          className="w-full h-full"
                          style={{
                            background: `linear-gradient(135deg, ${tone.swatches[0]}, ${tone.swatches[1]})`,
                          }}
                        />
                      )}
                    </div>
                  </div>
                  <p className="mt-1 text-xs md:text-[10px] text-muted text-right">
                    AI 생성 이미지 (색감 예시)
                  </p>

                  {/* Color Swatch Strip */}
                  <div className="mt-2 flex items-center gap-1" aria-hidden="true">
                    {tone.swatches.map((hex) => (
                      <span
                        key={hex}
                        className="h-2 flex-1 border border-win-border"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  <p className="mt-2 font-pixel text-[11px] md:text-[10px] text-sky-deep">
                    {tone.subtitle}
                  </p>
                  <h3 className="mt-0.5 text-base md:text-sm font-bold text-navy-ink">
                    {tone.title}
                  </h3>
                  <p className="mt-1.5 text-sm md:text-xs text-ink leading-relaxed">
                    {tone.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-dashed border-win-border flex items-center justify-between gap-2 text-sm md:text-xs">
                  <span className="text-xs md:text-[11px] text-muted min-w-0 break-words">
                    {tone.recommendedBrands}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectColorTone(tone.id)}
                    className="retro-link min-h-[44px] md:min-h-0 px-1 inline-flex items-center font-bold shrink-0 cursor-pointer"
                  >
                    {isSelected ? '선택됨' : '기종 보기'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Part 2: 촬영 목적별 카메라 추천 */}
      <div className="border border-win-border bg-white">
        <div
          className="px-3.5 sm:px-4 py-2.5 border-b-2 border-sky-mid flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #F1F4F8 100%)',
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <PixelFolderIcon className="w-4 h-4 shrink-0" />
            <h2 className="text-base font-bold text-navy-ink">
              촬영 목적별 카메라 추천{' '}
              <span className="font-pixel text-xs text-sky-deep font-normal ml-1 inline-block">
                [PURPOSE PICK]
              </span>
            </h2>
          </div>

          {/* 2000s Beveled Purpose Tabs (2x2 on narrow mobile, horizontal strip on >= sm) */}
          <div
            role="tablist"
            aria-label="촬영 목적 선택"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 w-full sm:w-auto"
          >
            {PURPOSES.map((purpose) => {
              const active = selectedPurposeTab === purpose.id;
              return (
                <button
                  key={purpose.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedPurposeTab(purpose.id)}
                  className={`min-h-[44px] md:min-h-0 px-3 py-2 md:py-1 text-sm md:text-xs font-bold whitespace-nowrap cursor-pointer ${
                    active ? 'retro-btn-primary' : 'retro-btn'
                  }`}
                >
                  {purpose.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-3 sm:p-4 space-y-4">
          <div className="bg-sky-light border border-win-border px-3.5 py-3 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="text-sm md:text-xs text-ink">
              <p className="font-bold text-navy-ink flex items-start sm:items-center gap-1.5">
                <PixelSparkleIcon className="w-3.5 h-3.5 shrink-0 mt-1 sm:mt-0" />
                <span>
                  {activePurposeInfo.title} 추천 — {activePurposeInfo.lead}
                </span>
              </p>
              <p className="mt-1 text-muted">선정 기준: {activePurposeInfo.criteria}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectPurpose(selectedPurposeTab)}
              className="retro-btn min-h-[44px] md:min-h-0 px-3.5 py-2 md:py-1.5 text-sm md:text-xs font-bold whitespace-nowrap shrink-0 self-stretch sm:self-center cursor-pointer"
            >
              목록에서 전체 보기 ▸
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {purposeRecommendedCameras.map((cam) => (
              <div
                key={cam.id}
                className="border border-win-border bg-white p-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <CameraVisual
                      camera={cam}
                      className="w-24 h-20"
                      wrapperClassName="shrink-0"
                      showDateStamp={false}
                    />
                    <div className="min-w-0">
                      <p className="text-xs md:text-[11px] text-muted">
                        {cam.brand} · {cam.releaseYear}년
                      </p>
                      <h3 className="mt-0.5 text-[15px] md:text-sm font-bold leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenDetail(cam)}
                          className="retro-link text-left cursor-pointer break-words"
                        >
                          {cam.name}
                        </button>
                      </h3>
                      <p className="mt-1 text-xs md:text-[11px] text-sky-deep font-bold">
                        {cam.colorToneLabel}
                      </p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm md:text-xs text-ink leading-relaxed md:line-clamp-2">
                    {cam.summary}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-dashed border-win-border flex items-center justify-between text-sm md:text-xs">
                  <span className="font-mono text-sm text-navy-ink">
                    {cam.lensEquiv.split(' ')[0]} · {cam.aperture}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenDetail(cam)}
                    className="retro-link min-h-[44px] md:min-h-0 px-1 inline-flex items-center cursor-pointer font-bold md:font-normal"
                  >
                    상세정보
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
