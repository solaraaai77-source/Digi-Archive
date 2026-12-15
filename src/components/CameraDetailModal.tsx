import { useEffect } from 'react';
import { PURPOSES, type CameraModel } from '../data/cameras';
import { CameraVisual } from './CameraVisual';
import { PixelCameraIcon } from './PixelIcons';

interface CameraDetailModalProps {
  camera: CameraModel | null;
  onClose: () => void;
  isInCompare: boolean;
  onToggleCompare: (cameraId: string) => void;
}

export function CameraDetailModal({
  camera,
  onClose,
  isInCompare,
  onToggleCompare,
}: CameraDetailModalProps) {
  useEffect(() => {
    if (!camera) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [camera, onClose]);

  if (!camera) return null;

  const purposeLabels = camera.purposes
    .map((pid) => PURPOSES.find((p) => p.id === pid)?.title ?? pid)
    .join(' · ');

  const traitLabels: string[] = [];
  if (camera.isUltraSlim) traitLabels.push('초소형 및 슬림형');
  if (camera.isUniqueDesign) traitLabels.push('독특한 디자인');
  if (camera.isBeginnerPick) traitLabels.push('입문자 추천');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-camera-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#0F2D5C]/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92dvh] sm:max-h-[90vh] overflow-y-auto overflow-x-hidden bg-white border-2 border-navy-ink flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Classic 2000s White & Pale Sky Pop-up Title Bar */}
        <div
          className="sticky top-0 z-10 px-3 sm:px-3.5 py-2 border-b-2 border-win-border flex items-center justify-between gap-2 shrink-0"
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #E7F0FA 100%)',
          }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <PixelCameraIcon className="w-5 h-5 shrink-0" />
            <span className="font-pixel text-xs sm:text-sm text-navy-ink truncate">
              {camera.brand} - {camera.name} ({camera.releaseYear})
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="상세 정보 창 닫기"
            className="retro-btn min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 sm:w-7 sm:h-7 flex items-center justify-center text-sm sm:text-xs font-bold shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Body (vertical stack on mobile, 2 columns on >= md) */}
        <div className="p-3.5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Left: Photo Frame + Price Box + Compare Button + Source Box */}
          <div className="md:col-span-5 space-y-3 min-w-0">
            <div className="bg-sky-light border border-win-border p-2">
              <CameraVisual camera={camera} className="aspect-[4/3] w-full" />
              <div className="mt-1.5 flex items-center justify-between text-xs md:text-[11px] text-navy-ink">
                <span className="font-pixel">PHOTO PLATE</span>
                <span className="font-mono text-sm">{camera.dateStamp}</span>
              </div>
            </div>

            <div className="p-3 bg-sky-light/70 border border-win-border text-sm md:text-xs">
              <p className="text-muted">예상 중고 가격대</p>
              <p className="mt-0.5 text-base font-bold text-navy-ink">
                {camera.usedPriceLabel}
              </p>
              <p className="mt-1 text-xs md:text-[11px] text-muted leading-relaxed">
                ※ 기기 상태, 구성품 유무 및 거래 시기에 따라 달라질 수 있으며 미확인 항목은
                &lsquo;정보 확인 필요&rsquo;로 표기합니다.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleCompare(camera.id)}
              className={`w-full min-h-[44px] md:min-h-0 py-2.5 md:py-2 px-3 text-sm md:text-xs font-bold cursor-pointer ${
                isInCompare ? 'retro-btn-primary' : 'retro-btn'
              }`}
            >
              {isInCompare
                ? '✓ 비교 목록에 담김 (클릭 시 해제)'
                : '+ 스펙 비교함에 담기'}
            </button>

            {/* Product Info & Image Source */}
            <div className="p-3 bg-[#F8FAFC] border border-win-border text-xs md:text-[11px] space-y-1.5 min-w-0">
              <p className="font-bold text-navy-ink">■ 제품 정보 및 이미지 출처</p>
              <p className="text-ink leading-relaxed break-words">
                <strong>사양 출처:</strong> {camera.infoSourceName}
                <br />
                <a
                  href={camera.infoSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-link mobile-url-wrap break-all"
                >
                  {camera.infoSourceUrl}
                </a>
              </p>
              <p className="text-muted leading-relaxed">
                <strong>이미지 구분:</strong>{' '}
                {camera.photoSrc
                  ? 'Google AI Studio 생성 이미지 (실제 제조사 제품 사진 아님)'
                  : '자체 제작 SVG 벡터 도판 (실제 제품 사진 확인 필요)'}
              </p>
            </div>
          </div>

          {/* Right: Title, Summary, Specs Table, Pros/Cons */}
          <div className="md:col-span-7 space-y-4 min-w-0">
            <div>
              <p className="text-sm md:text-xs font-bold text-sky-deep">
                {camera.brand} · {camera.series} 시리즈
              </p>
              <h2
                id="modal-camera-title"
                className="mt-0.5 text-xl sm:text-2xl font-bold text-navy-ink break-words"
              >
                {camera.name}
              </h2>
              <p className="mt-1 text-sm md:text-xs text-muted break-words">
                국가별·동일 기종 표기: <strong>{camera.altName}</strong>
              </p>
              <p className="mt-1 text-sm md:text-xs text-muted break-words">
                대표 색감: <strong className="text-sky-deep">{camera.colorToneLabel}</strong> ·
                추천 촬영 목적: <strong>{purposeLabels}</strong>
              </p>
              {traitLabels.length > 0 && (
                <p className="mt-1 text-sm md:text-xs font-bold text-link-hover">
                  분류 특성: {traitLabels.join(' · ')}
                </p>
              )}
              <p className="mt-2.5 text-[15px] md:text-sm text-ink leading-relaxed">
                {camera.summary}
              </p>
            </div>

            <div className="p-3 bg-sky-light border border-win-border text-sm md:text-xs">
              <p className="font-bold text-navy-ink">■ 색감 및 촬영 특징</p>
              <p className="mt-1 text-ink leading-relaxed">
                {camera.colorCharacteristics}
              </p>
              <p className="mt-1.5 text-xs md:text-[11px] text-muted">
                ※ 촬영 환경·광원·화이트밸런스 설정에 따라 실제 색감 표현이 달라질 수 있습니다.
              </p>
            </div>

            {/* Classic HTML Spec Table */}
            <div className="border border-win-border">
              <table className="w-full border-collapse text-sm md:text-xs">
                <tbody className="divide-y divide-win-border">
                  <tr>
                    <th className="p-2.5 md:p-2 bg-sky-light/80 text-left font-bold text-navy-ink w-24 sm:w-28 border-r border-win-border align-top">
                      출시 연도
                    </th>
                    <td className="p-2.5 md:p-2 text-ink font-mono text-sm">
                      {camera.releaseYear}년
                    </td>
                  </tr>
                  <tr>
                    <th className="p-2.5 md:p-2 bg-sky-light/80 text-left font-bold text-navy-ink border-r border-win-border align-top">
                      외관 색상
                    </th>
                    <td className="p-2.5 md:p-2 text-ink break-words">{camera.bodyColorLabel}</td>
                  </tr>
                  <tr>
                    <th className="p-2.5 md:p-2 bg-sky-light/80 text-left font-bold text-navy-ink border-r border-win-border align-top">
                      유효 화소수
                    </th>
                    <td className="p-2.5 md:p-2 text-ink break-words">{camera.megapixels}</td>
                  </tr>
                  <tr>
                    <th className="p-2.5 md:p-2 bg-sky-light/80 text-left font-bold text-navy-ink border-r border-win-border align-top">
                      센서 종류
                    </th>
                    <td className="p-2.5 md:p-2 text-ink break-words">
                      [{camera.sensorCategory}] {camera.sensorType} ({camera.sensorSize})
                    </td>
                  </tr>
                  <tr>
                    <th className="p-2.5 md:p-2 bg-sky-light/80 text-left font-bold text-navy-ink border-r border-win-border align-top">
                      광학 줌 / 렌즈
                    </th>
                    <td className="p-2.5 md:p-2 text-ink break-words">
                      {camera.opticalZoom} ({camera.lensEquiv} / {camera.aperture})
                    </td>
                  </tr>
                  <tr>
                    <th className="p-2.5 md:p-2 bg-sky-light/80 text-left font-bold text-navy-ink border-r border-win-border align-top">
                      메모리카드
                    </th>
                    <td className="p-2.5 md:p-2 text-ink break-words">{camera.memoryCard}</td>
                  </tr>
                  <tr>
                    <th className="p-2.5 md:p-2 bg-sky-light/80 text-left font-bold text-navy-ink border-r border-win-border align-top">
                      배터리 / 무게
                    </th>
                    <td className="p-2.5 md:p-2 text-ink break-words">
                      {camera.battery} ({camera.weight})
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pros & Cons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm md:text-xs">
              <div className="p-3 md:p-2.5 bg-[#F4F9FF] border border-sky-bar">
                <p className="font-bold text-navy-ink mb-1">▲ 장점</p>
                <ul className="list-disc list-inside space-y-1 text-ink leading-relaxed">
                  {camera.pros.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 md:p-2.5 bg-[#FAF8F5] border border-win-border">
                <p className="font-bold text-ink mb-1">▼ 단점</p>
                <ul className="list-disc list-inside space-y-1 text-muted leading-relaxed">
                  {camera.cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="text-sm md:text-xs space-y-2">
              <div>
                <p className="font-bold text-navy-ink mb-1">■ 주요 특징</p>
                <ul className="list-disc list-inside space-y-1 text-ink leading-relaxed">
                  {camera.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 md:p-2.5 bg-[#FFF9E6] border border-[#D4B450]">
                <p className="font-bold text-[#664D00]">★ 중고 구매 시 체크 포인트</p>
                <p className="mt-1 text-ink leading-relaxed">
                  {camera.buyingCheckPoint}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Touch-Friendly Bottom Bar (Back/Close & Compare) */}
        <div className="md:hidden sticky bottom-0 z-10 bg-[#F8FAFC] border-t-2 border-win-border px-3 py-2.5 grid grid-cols-2 gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="retro-btn min-h-[44px] px-2 text-[13px] min-[360px]:text-sm font-bold cursor-pointer whitespace-nowrap"
          >
            ← 뒤로 / 닫기
          </button>
          <button
            type="button"
            onClick={() => onToggleCompare(camera.id)}
            className={`min-h-[44px] px-2 text-[13px] min-[360px]:text-sm font-bold cursor-pointer whitespace-nowrap ${
              isInCompare ? 'retro-btn-primary' : 'retro-btn'
            }`}
          >
            {isInCompare ? '✓ 비교 해제' : '+ 비교하기'}
          </button>
        </div>
      </div>
    </div>
  );
}
