import { BRANDS, CAMERAS, PURPOSES, type CameraModel } from '../data/cameras';
import { CameraVisual } from './CameraVisual';
import { PixelStarIcon } from './PixelIcons';

interface CompareSectionProps {
  compareIds: string[];
  onUpdateSlot: (slotIndex: number, cameraId: string) => void;
  onRemoveFromCompare: (cameraId: string) => void;
  onClearCompare: () => void;
  onResetDefaultCompare: () => void;
  onOpenDetail: (camera: CameraModel) => void;
  onBrowseCameras?: () => void;
}

export function CompareSection({
  compareIds,
  onUpdateSlot,
  onRemoveFromCompare,
  onClearCompare,
  onResetDefaultCompare,
  onOpenDetail,
  onBrowseCameras,
}: CompareSectionProps) {
  const selectedCameras: (CameraModel | null)[] = [0, 1, 2].map((idx) => {
    const id = compareIds[idx];
    return id ? CAMERAS.find((c) => c.id === id) ?? null : null;
  });

  const activeCount = selectedCameras.filter(Boolean).length;

  const formatPurposeNames = (cam: CameraModel) =>
    cam.purposes
      .map((pid) => PURPOSES.find((p) => p.id === pid)?.title ?? pid)
      .join(' · ');

  const formatTraits = (cam: CameraModel) => {
    const list: string[] = [];
    if (cam.isUltraSlim) list.push('초소형·슬림형');
    if (cam.isUniqueDesign) list.push('독특한 디자인');
    if (cam.isBeginnerPick) list.push('입문자 추천');
    return list.length > 0 ? list.join(' · ') : '표준 콤팩트';
  };

  return (
    <section id="page-compare" className="bg-white border-b-2 border-win-border px-3.5 sm:px-6 py-6 sm:py-8 w-full min-w-0">
      <div
        className="px-3.5 sm:px-4 py-2.5 border border-win-border border-b-2 border-b-sky-bar flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F1F4F8 100%)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <PixelStarIcon className="w-4 h-4 shrink-0" />
          <h1 className="text-base sm:text-lg font-bold text-navy-ink">
            카메라 사양 비교{' '}
            <span className="font-pixel text-xs text-sky-deep font-normal ml-1 inline-block">
              [SPEC COMPARE · {CAMERAS.length} MODELS]
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onResetDefaultCompare}
            className="retro-btn min-h-[44px] md:min-h-0 px-3 py-2 md:py-1 text-sm md:text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            추천 3종 불러오기
          </button>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onClearCompare}
              className="retro-btn min-h-[44px] md:min-h-0 px-3 py-2 md:py-1 text-sm md:text-xs font-bold text-link-hover cursor-pointer whitespace-nowrap"
            >
              모두 비우기
            </button>
          )}
        </div>
      </div>

      <p className="mt-3 text-sm text-ink leading-relaxed">
        12개 브랜드 총 {CAMERAS.length}종의 카메라 중 최대 3대를 선택해 출시 연도, 화소, 센서 종류,
        외관 색상, 렌즈 사양 및 색감을 한눈에 비교해 보세요.
      </p>

      {/* 3 Slot Selector Controls Grouped by Brand */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {[0, 1, 2].map((slotIdx) => {
          const currentCam = selectedCameras[slotIdx];
          return (
            <div
              key={slotIdx}
              className="bg-sky-light border border-win-border p-3 md:p-2.5 space-y-1.5 min-w-0"
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`compare-slot-${slotIdx}`}
                  className="font-pixel text-xs md:text-[11px] text-navy-ink"
                >
                  COMPARE SLOT 0{slotIdx + 1}
                </label>
                {currentCam && (
                  <button
                    type="button"
                    onClick={() => onRemoveFromCompare(currentCam.id)}
                    className="retro-link min-h-[44px] md:min-h-0 px-1 inline-flex items-center text-sm md:text-[11px] cursor-pointer"
                  >
                    [제거]
                  </button>
                )}
              </div>

              <select
                id={`compare-slot-${slotIdx}`}
                value={currentCam?.id ?? ''}
                onChange={(e) => onUpdateSlot(slotIdx, e.target.value)}
                className="retro-inset w-full h-11 md:h-8 px-2.5 md:px-2 text-sm md:text-xs text-ink cursor-pointer"
              >
                <option value="">-- 비교할 기종 선택 --</option>
                {BRANDS.map((brand) => {
                  const brandCams = CAMERAS.filter((c) => c.brand === brand);
                  return (
                    <optgroup key={brand} label={`${brand} (${brandCams.length}종)`}>
                      {brandCams.map((cam) => {
                        const alreadyUsedElsewhere =
                          compareIds.includes(cam.id) && currentCam?.id !== cam.id;
                        return (
                          <option
                            key={cam.id}
                            value={cam.id}
                            disabled={alreadyUsedElsewhere}
                          >
                            {cam.name} ({cam.releaseYear})
                          </option>
                        );
                      })}
                    </optgroup>
                  );
                })}
              </select>
            </div>
          );
        })}
      </div>

      {/* Classic HTML Spec Comparison Table (Internal Horizontal Scroll Only) */}
      {activeCount > 0 ? (
        <div className="mt-4 space-y-1.5 w-full min-w-0">
          <p className="md:hidden text-xs font-bold text-sky-deep">
            ← 아래 비교표 영역 내부를 좌우로 밀어서 사양을 비교하세요 →
          </p>
          <div className="w-full max-w-full border-2 border-win-border overflow-x-auto overscroll-x-contain bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm md:text-xs">
              <thead>
                <tr className="border-b-2 border-win-border bg-sky-light/80">
                  <th scope="col" className="w-32 md:w-36 p-3 font-bold text-navy-ink align-top">
                    비교 항목
                  </th>
                  {selectedCameras.map((cam, idx) => (
                    <th
                      key={idx}
                      scope="col"
                      className="w-1/3 p-3 align-top border-l border-win-border"
                    >
                    {cam ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenDetail(cam)}
                          className="block w-full text-left cursor-pointer"
                        >
                          <CameraVisual
                            camera={cam}
                            className="aspect-[4/3] w-full mb-2"
                          />
                          <span className="font-pixel text-[11px] text-sky-deep block">
                            {cam.brand} · {cam.releaseYear}
                          </span>
                          <span className="retro-link text-sm font-bold block mt-0.5">
                            {cam.name}
                          </span>
                        </button>
                      </div>
                    ) : (
                      <div className="aspect-[4/3] w-full border border-dashed border-win-border bg-white flex items-center justify-center p-4 text-center font-normal text-muted">
                        상단 슬롯에서 기종을 선택하거나
                        <br />
                        [CAMERA] 목록에서 [+ 비교]를 눌러주세요.
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-win-border">
              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  출시 연도
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td
                    key={idx}
                    className="p-3 border-l border-win-border font-mono text-sm text-ink"
                  >
                    {cam ? `${cam.releaseYear}년` : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  외관 색상 / 분류
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td key={idx} className="p-3 border-l border-win-border text-ink">
                    {cam ? `${cam.bodyColorLabel} (${formatTraits(cam)})` : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  유효 화소수
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td
                    key={idx}
                    className="p-3 border-l border-win-border font-mono text-sm text-ink"
                  >
                    {cam ? cam.megapixels : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  센서 종류 / 크기
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td key={idx} className="p-3 border-l border-win-border text-ink">
                    {cam ? `[${cam.sensorCategory}] ${cam.sensorType} (${cam.sensorSize})` : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  광학 줌 / 렌즈
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td key={idx} className="p-3 border-l border-win-border text-ink">
                    {cam ? `${cam.opticalZoom} (${cam.lensEquiv} / ${cam.aperture})` : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  대표 색감 성향
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td key={idx} className="p-3 border-l border-win-border text-ink">
                    {cam ? (
                      <div>
                        <p className="font-bold text-sky-deep">{cam.colorToneLabel}</p>
                        <p className="mt-1 text-muted leading-relaxed">
                          {cam.colorCharacteristics}
                        </p>
                      </div>
                    ) : (
                      '—'
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  추천 촬영 목적
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td key={idx} className="p-3 border-l border-win-border text-ink">
                    {cam ? formatPurposeNames(cam) : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  지원 메모리카드
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td key={idx} className="p-3 border-l border-win-border text-ink">
                    {cam ? cam.memoryCard : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  배터리 / 무게
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td key={idx} className="p-3 border-l border-win-border text-ink">
                    {cam ? `${cam.battery} · ${cam.weight}` : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60">
                  예상 중고 시세
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td
                    key={idx}
                    className="p-3 border-l border-win-border font-bold text-navy-ink"
                  >
                    {cam ? cam.usedPriceLabel : '—'}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60 align-top">
                  장점 / 단점
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td
                    key={idx}
                    className="p-3 border-l border-win-border text-ink leading-relaxed align-top space-y-2"
                  >
                    {cam ? (
                      <>
                        <div>
                          <p className="font-bold text-navy-ink">▲ 장점</p>
                          <ul className="list-disc list-inside space-y-0.5">
                            {cam.pros.map((p) => (
                              <li key={p}>{p}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-bold text-muted">▼ 단점</p>
                          <ul className="list-disc list-inside space-y-0.5 text-muted">
                            {cam.cons.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <th scope="row" className="p-3 font-bold text-navy-ink bg-sky-light/60 align-top">
                  주요 특징
                </th>
                {selectedCameras.map((cam, idx) => (
                  <td
                    key={idx}
                    className="p-3 border-l border-win-border text-ink leading-relaxed align-top"
                  >
                    {cam ? (
                      <ul className="space-y-1 list-disc list-inside">
                        {cam.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    ) : (
                      '—'
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
          </div>
        </div>
      ) : (
        <div className="mt-4 py-10 px-4 text-center bg-sky-light border border-win-border space-y-3">
          <div>
            <p className="text-base sm:text-sm font-bold text-navy-ink">
              비교할 카메라가 선택되지 않았습니다.
            </p>
            <p className="mt-1.5 text-sm md:text-xs text-muted">
              위 슬롯에서 기종을 고르거나 [추천 3종 불러오기] 버튼을 눌러주세요.
            </p>
          </div>
          {onBrowseCameras && (
            <button
              type="button"
              onClick={onBrowseCameras}
              className="retro-btn-primary min-h-[44px] md:min-h-0 px-4 py-2 text-sm md:text-xs font-bold cursor-pointer"
            >
              CAMERA 목록에서 고르기 ▸
            </button>
          )}
        </div>
      )}

      <p className="mt-3 text-sm md:text-xs text-muted leading-relaxed">
        ※ 예상 중고 가격은 상태, 구성품 유무 및 시기에 따라 달라질 수 있으며 미확인 정보는
        &lsquo;정보 확인 필요&rsquo;로 안내됩니다.
      </p>
    </section>
  );
}
