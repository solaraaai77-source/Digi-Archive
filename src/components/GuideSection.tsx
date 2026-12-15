import { useState } from 'react';
import { GLOSSARY_TERMS, SENSOR_COMPARISON_ROWS } from '../data/cameras';
import { PixelFolderIcon, PixelStarIcon, PixelSparkleIcon } from './PixelIcons';

const USED_CAMERA_CHECKLIST = [
  {
    id: 'lens',
    title: '렌즈 경통 돌출 및 작동 소음 확인',
    detail:
      '전원을 켰을 때 렌즈가 매끄럽게 나오고 들어가는지, 줌을 당길 때 긁히거나 멈추는 소리가 없는지 확인하세요. 렌즈 내부 곰팡이나 큰 먼지가 없는지도 중요합니다.',
  },
  {
    id: 'lcd',
    title: 'LCD 화면 황변·흑점 및 백라이트 확인',
    detail:
      '오래된 카메라는 액정 모서리가 누렇게 변색(황변)되거나 검은 얼룩(멍)이 생길 수 있습니다. 실제 사진 파일에는 영향이 없지만 구도 확인이 불편할 수 있으니 미리 체크하세요.',
  },
  {
    id: 'flash',
    title: '내장 플래시 정상 발광 테스트',
    detail:
      '빈티지 디카 감성의 핵심인 플래시가 실제로 터지는지 강제 발광 모드로 촬영해 확인하세요. 커패시터 노후로 충전이 오래 걸리거나 발광하지 않는 경우가 있습니다.',
  },
  {
    id: 'battery-door',
    title: '배터리실 누액 및 커버 잠금장치 파손 여부',
    detail:
      '특히 AA 건전지를 쓰는 초기 기종은 배터리 단자 부식(푸른/하얀 가루) 여부를 확인해야 합니다. 배터리 덮개 걸쇠가 부러져 테이프로 고정된 개체는 피하는 것이 좋습니다.',
  },
  {
    id: 'buttons',
    title: '셔터 반누름 및 휠 다이얼 오작동 점검',
    detail:
      '셔터를 살짝 눌러 초점(초록불)이 맞는지, 후면 십자 버튼이나 회전 다이얼을 눌렀을 때 의도한 메뉴가 정확히 선택되는지 확인하세요.',
  },
];

export function GuideSection() {
  const [checkedItems, setCheckedItems] = useState<string[]>(['lens']);

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="page-guide" className="bg-white border-b-2 border-win-border px-3.5 sm:px-6 py-6 sm:py-8 space-y-5 sm:space-y-6">
      {/* Section Header */}
      <div
        className="px-3.5 sm:px-4 py-2.5 border border-win-border border-b-2 border-b-sky-bar flex flex-wrap items-center justify-between gap-2"
        style={{
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F1F4F8 100%)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <PixelFolderIcon className="w-4 h-4 shrink-0" />
          <h2 className="text-base sm:text-lg font-bold text-navy-ink">
            입문자 가이드{' '}
            <span className="font-pixel text-xs text-sky-deep font-normal ml-1 inline-block">
              [BEGINNER GUIDE]
            </span>
          </h2>
        </div>
        <span className="text-sm md:text-xs text-navy-ink">
          빈티지 디카 구매 전 꼭 알아야 할 기본 정보
        </span>
      </div>

      {/* 01. 빈티지 디지털카메라란? */}
      <div className="border border-win-border bg-sky-light/35 p-3.5 sm:p-4">
        <h3 className="text-base font-bold text-navy-ink flex items-center gap-1.5 border-b border-dashed border-win-border pb-2">
          <PixelStarIcon className="w-4 h-4 shrink-0" />
          <span>1. 빈티지 디지털카메라란?</span>
        </h3>
        <div className="mt-3 space-y-2.5 text-[15px] md:text-sm text-ink leading-relaxed">
          <p>
            빈티지 디지털카메라(올드 디카)는 주로 2000년대 초반부터 2010년대 초
            사이에 출시된 콤팩트 디지털카메라를 뜻합니다. 최신 스마트폰처럼
            인공지능 보정으로 과하게 선명하게 만들지 않고, 300만~1,200만 화소의
            CCD 센서가 만들어내는 특유의 따뜻한 색감과 부드러운 입자감이
            매력입니다.
          </p>
          <p>
            필름 카메라처럼 매번 필름 값과 현상·스캔 비용이 들지 않으면서도
            2000년대 잡지 스냅 같은 레트로 감성을 디지털 파일로 바로 얻을 수
            있어 입문자들에게 꾸준히 사랑받고 있습니다.
          </p>
        </div>
      </div>

      {/* 02. CCD와 CMOS의 차이 & 기본 용어 */}
      <div className="border border-win-border bg-white p-3.5 sm:p-4 space-y-5">
        <h3 className="text-base font-bold text-navy-ink flex items-center gap-1.5 border-b border-dashed border-win-border pb-2">
          <PixelSparkleIcon className="w-4 h-4 shrink-0" />
          <span>2. CCD와 CMOS 센서의 차이 및 기본 카메라 용어</span>
        </h3>

        <div className="space-y-1.5">
          <p className="sm:hidden text-xs font-bold text-sky-deep">
            ← 표를 좌우로 밀어 비교 내용을 확인하세요 →
          </p>
          <div className="w-full max-w-full border border-win-border overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm md:text-xs">
              <thead>
                <tr className="bg-[#EEF3F8] border-b border-win-border text-navy-ink">
                  <th scope="col" className="p-2.5 font-bold w-28 md:w-32 border-r border-win-border">
                    구분
                  </th>
                  <th scope="col" className="p-2.5 font-bold border-r border-win-border">
                    CCD 센서 (빈티지 디카 주력)
                  </th>
                  <th scope="col" className="p-2.5 font-bold">
                    CMOS 센서 (현대 카메라 주력)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-win-border">
                {SENSOR_COMPARISON_ROWS.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 1 ? 'bg-sky-light/40' : 'bg-white'}>
                    <th
                      scope="row"
                      className="p-2.5 font-bold text-navy-ink bg-sky-light/70 border-r border-win-border align-top"
                    >
                      {row.label}
                    </th>
                    <td className="p-2.5 border-r border-win-border text-ink leading-relaxed align-top">
                      {row.ccd}
                    </td>
                    <td className="p-2.5 text-muted leading-relaxed align-top">
                      {row.cmos}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h4 className="text-sm md:text-xs font-bold text-navy-ink mb-2.5">
            [기본 카메라 용어 설명]
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GLOSSARY_TERMS.map((item) => (
              <div
                key={item.term}
                className="p-3 bg-sky-light/50 border border-win-border"
              >
                <p className="text-sm md:text-xs font-bold text-navy-ink">{item.term}</p>
                <p className="mt-1 text-sm md:text-xs font-bold text-sky-deep">
                  {item.summary}
                </p>
                <p className="mt-1.5 text-sm md:text-xs text-ink leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 03. 중고 카메라 구매 시 확인사항 */}
      <div className="border border-win-border bg-white p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-win-border pb-2">
          <h3 className="text-base font-bold text-navy-ink flex items-center gap-1.5">
            <PixelStarIcon className="w-4 h-4 shrink-0" />
            <span>3. 중고 카메라 구매 시 확인해야 할 사항</span>
          </h3>
          <span className="text-sm md:text-xs font-bold text-sky-deep">
            체크 완료: {checkedItems.length} / {USED_CAMERA_CHECKLIST.length}
          </span>
        </div>

        <p className="mt-2.5 text-sm md:text-xs text-muted leading-relaxed">
          출시된 지 오래된 기종은 공식 수리가 어렵기 때문에 구매 전 아래 항목을
          탭하며 꼭 점검해 보세요.
        </p>

        <div className="mt-3 space-y-2">
          {USED_CAMERA_CHECKLIST.map((item) => {
            const checked = checkedItems.includes(item.id);
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3 p-3 sm:p-2.5 min-h-[44px] border cursor-pointer ${
                  checked
                    ? 'bg-sky-light border-sky-bar'
                    : 'bg-white border-win-border hover:bg-sky-light/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleChecklist(item.id)}
                  className="mt-0.5 w-5 h-5 sm:w-4 sm:h-4 accent-[#245BA8] cursor-pointer shrink-0"
                />
                <div className="text-sm md:text-xs">
                  <p
                    className={`font-bold ${
                      checked ? 'text-sky-deep line-through' : 'text-navy-ink'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-ink leading-relaxed">{item.detail}</p>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 04. 배터리 및 메모리카드 확인 방법 */}
      <div className="border border-win-border bg-sky-light/35 p-3.5 sm:p-4">
        <h3 className="text-base font-bold text-navy-ink flex items-center gap-1.5 border-b border-dashed border-win-border pb-2">
          <PixelFolderIcon className="w-4 h-4 shrink-0" />
          <span>4. 배터리 및 메모리카드 확인 방법</span>
        </h3>

        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="p-3.5 bg-white border border-win-border">
            <h4 className="text-sm md:text-xs font-bold text-sky-deep mb-2">
              ■ 메모리카드 호환성 확인법
            </h4>
            <ul className="space-y-2 text-sm md:text-xs text-ink leading-relaxed list-disc list-inside">
              <li>
                <strong>SD vs SDHC 용량 제한:</strong> 2006년 이전 출시 기종은
                4GB 이상의 SDHC 카드를 인식하지 못하고{' '}
                <strong>2GB 이하 일반 SD 카드</strong>만 지원합니다.
              </li>
              <li>
                <strong>Sony 메모리스틱 Duo:</strong> 소니 사이버샷은 일반 SD
                카드 대신 전용 <strong>Memory Stick PRO Duo</strong>가 필요합니다.
              </li>
              <li>
                <strong>Olympus · Fujifilm xD 카드:</strong> 초기 모델은 단종된{' '}
                <strong>xD-Picture Card</strong>를 사용하므로 카드 포함 매물을
                권장합니다.
              </li>
              <li>
                <strong>스마트폰 전송:</strong> USB-C 또는 라이트닝용 멀티 카드
                리더기(SD/MS/xD 지원)를 사용하면 편리합니다.
              </li>
            </ul>
          </div>

          <div className="p-3.5 bg-white border border-win-border">
            <h4 className="text-sm md:text-xs font-bold text-sky-deep mb-2">
              ■ 배터리 및 충전 방식 확인법
            </h4>
            <ul className="space-y-2 text-sm md:text-xs text-ink leading-relaxed list-disc list-inside">
              <li>
                <strong>전용 리튬이온 배터리:</strong> 배터리 뒷면 모델명(예:
                NB-4L, NP-BD1, LI-42B)으로 호환 배터리 및 USB 충전기를 쉽게 찾을
                수 있습니다.
              </li>
              <li>
                <strong>스웰링(부풀어 오름) 주의:</strong> 오래된 정품 배터리가
                부풀어 빠지지 않는 사례가 있으니 새 호환 배터리를 여분으로 준비하세요.
              </li>
              <li>
                <strong>AA 건전지 지원 모델:</strong> Coolpix 3200 등 AA 건전지
                기종은 알카라인보다 <strong>니켈수소(Ni-MH) 충전지</strong> 사용이
                안정적입니다.
              </li>
              <li>
                <strong>크래들 전용 충전 모델:</strong> 일부 카시오·소니 슬림
                모델은 전용 거치대(크래들) 포함 여부를 반드시 확인하세요.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
